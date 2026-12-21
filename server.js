const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const VAULT_DIR = path.resolve(__dirname);
const ttsMemoryCache = new Map();

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};

function safeResolve(baseDir, rawRelPath) {
  if (!rawRelPath || rawRelPath.includes('\0')) return null;
  const cleaned = rawRelPath.replace(/^[/\\]+/, '');
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, cleaned);
  if (resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + path.sep)) {
    return resolvedTarget;
  }
  return null;
}

function sendError(res, status, message) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8'
  });
  res.end(message);
}

function serveFile(res, filePath, contentType, extraHeaders = {}) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      sendError(res, err.code === 'ENOENT' ? 404 : 500, err.code === 'ENOENT' ? 'Not Found' : 'Internal Server Error');
      return;
    }
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      ...extraHeaders
    });
    res.end(content);
  });
}

function serveStreamWithRange(req, res, filePath, contentType) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      sendError(res, 404, 'Not Found');
      return;
    }

    const total = stat.size;
    const rangeHeader = req.headers.range;

    if (rangeHeader && /^bytes=/i.test(rangeHeader)) {
      const parts = rangeHeader.replace(/^bytes=/i, '').split('-');
      const start = parts[0] ? parseInt(parts[0], 10) : 0;
      const end = parts[1] ? parseInt(parts[1], 10) : total - 1;

      if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || end >= total || start > end) {
        res.writeHead(416, {
          ...SECURITY_HEADERS,
          'Content-Range': `bytes */${total}`
        });
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        ...SECURITY_HEADERS,
        'Content-Type': contentType,
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': total,
      'Accept-Ranges': 'bytes'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

function resolveFirstExisting(baseDirs, relPath) {
  for (const baseDir of baseDirs) {
    const candidate = safeResolve(baseDir, relPath);
    if (!candidate) return { forbidden: true, path: null };
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return { forbidden: false, path: candidate };
    }
  }
  return { forbidden: false, path: null };
}

const server = http.createServer((req, res) => {
  let reqUrl;
  try {
    reqUrl = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    sendError(res, 400, 'Bad Request');
    return;
  }

  // Google Pixel APK UI Studio
  if (reqUrl === '/pixel-studio' || reqUrl === '/studio' || reqUrl === '/design') {
    serveFile(res, path.join(VAULT_DIR, 'pixel_studio.html'), 'text/html; charset=utf-8');
    return;
  }

  // Main 30-Day Master Course
  if (reqUrl === '/' || reqUrl === '/index.html' || reqUrl === '/course' || reqUrl === '/30days') {
    serveFile(res, path.join(VAULT_DIR, 'index.html'), 'text/html; charset=utf-8');
    return;
  }

  // Indonesian Cloud TTS Proxy (tl=id) for Bahasa Gaul phrases
  if (reqUrl === '/tts') {
    const queryStr = (req.url || '').split('?')[1] || '';
    const params = new URLSearchParams(queryStr);
    const text = (params.get('q') || '').trim().slice(0, 200);
    if (!text) {
      sendError(res, 400, 'Missing q parameter');
      return;
    }
    if (ttsMemoryCache.has(text)) {
      const cachedBuf = ttsMemoryCache.get(text);
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'audio/mpeg',
        'Content-Length': cachedBuf.length,
        'Cache-Control': 'public, max-age=86400'
      });
      res.end(cachedBuf);
      return;
    }
    const ttsUrl = 'https://translate.google.com/translate_tts?ie=UTF-8&q=' + encodeURIComponent(text) + '&tl=id&client=tw-ob';
    https.get(ttsUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (ttsRes) => {
      if (ttsRes.statusCode !== 200) {
        sendError(res, 502, 'Upstream TTS error');
        return;
      }
      const chunks = [];
      ttsRes.on('data', (c) => chunks.push(c));
      ttsRes.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (ttsMemoryCache.size > 500) ttsMemoryCache.clear();
        ttsMemoryCache.set(text, buf);
        res.writeHead(200, {
          ...SECURITY_HEADERS,
          'Content-Type': 'audio/mpeg',
          'Content-Length': buf.length,
          'Cache-Control': 'public, max-age=86400'
        });
        res.end(buf);
      });
    }).on('error', () => {
      sendError(res, 502, 'TTS network error');
    });
    return;
  }

  // Static JSON / JS / PWA assets
  const exactRoutes = {
    '/audio_manifest.json': ['audio_manifest.json', 'application/json; charset=utf-8'],
    '/curriculum_data.js': ['curriculum_data.js', 'application/javascript; charset=utf-8'],
    '/pimsleur_suite_data.js': ['pimsleur_suite_data.js', 'application/javascript; charset=utf-8'],
    '/gaul_data.js': ['gaul_data.js', 'application/javascript; charset=utf-8'],
    '/pimsleur_suite_master.json': ['pimsleur_suite_master.json', 'application/json; charset=utf-8'],
    '/pimsleur_data.json': ['pimsleur_data.json', 'application/json; charset=utf-8'],
    '/manifest.json': ['manifest.json', 'application/manifest+json; charset=utf-8'],
    '/sw.js': ['sw.js', 'application/javascript; charset=utf-8'],
    '/icon-192.png': ['icon-192.png', 'image/png'],
    '/icon-512.png': ['icon-512.png', 'image/png']
  };

  if (exactRoutes[reqUrl]) {
    const [relFile, mime] = exactRoutes[reqUrl];
    serveFile(res, path.join(VAULT_DIR, relFile), mime);
    return;
  }

  // APKG Download
  if (reqUrl === '/download-deck' || reqUrl === '/Indonesian_Spy_Master_Deck.apkg') {
    const apkgPath = path.join(VAULT_DIR, 'Indonesian_Spy_Master_Deck.apkg');
    if (fs.existsSync(apkgPath)) {
      const stat = fs.statSync(apkgPath);
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename="Indonesian_Spy_Master_Deck.apkg"',
        'Content-Length': stat.size
      });
      fs.createReadStream(apkgPath).pipe(res);
      return;
    }
  }

  // APK Download
  if (reqUrl === '/download-apk' || reqUrl === '/Indonesian_Master.apk' || reqUrl === '/app.apk') {
    const apkPath = path.join(VAULT_DIR, 'Indonesian_Master.apk');
    if (fs.existsSync(apkPath)) {
      const stat = fs.statSync(apkPath);
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': 'attachment; filename="Indonesian_Master.apk"',
        'Content-Length': stat.size
      });
      fs.createReadStream(apkPath).pipe(res);
      return;
    }
  }

  // Audio routes (both relative underscore paths and legacy hyphenated paths)
  const audioPrefixes = [
    { prefix: '/native_audio/', dirs: [path.join(VAULT_DIR, 'native_audio')] },
    { prefix: '/native-audio/', dirs: [path.join(VAULT_DIR, 'native_audio')] },
    {
      prefix: '/dli_audio/',
      dirs: [path.join(VAULT_DIR, 'dli_audio'), path.join(VAULT_DIR, 'DLI_Course', 'Student_Manuals', 'Audio')]
    },
    {
      prefix: '/dli-audio/',
      dirs: [path.join(VAULT_DIR, 'DLI_Course', 'Student_Manuals', 'Audio'), path.join(VAULT_DIR, 'dli_audio')]
    },
    {
      prefix: '/pimsleur_audio/',
      dirs: [path.join(VAULT_DIR, 'pimsleur_audio'), path.join(VAULT_DIR, 'Pimsleur_Course', 'PIMSELUR')]
    },
    {
      prefix: '/pimsleur-audio/',
      dirs: [path.join(VAULT_DIR, 'Pimsleur_Course', 'PIMSELUR'), path.join(VAULT_DIR, 'pimsleur_audio')]
    }
  ];

  for (const route of audioPrefixes) {
    if (reqUrl.startsWith(route.prefix)) {
      const relAudio = reqUrl.slice(route.prefix.length);
      const result = resolveFirstExisting(route.dirs, relAudio);
      if (result.forbidden) {
        sendError(res, 403, 'Forbidden');
        return;
      }
      if (result.path) {
        serveStreamWithRange(req, res, result.path, 'audio/mpeg');
        return;
      }
      sendError(res, 404, 'Not Found');
      return;
    }
  }

  // PDF routes: /pdf/* and direct relative study directories
  const pdfPrefixes = ['/pdf/', '/Peace_Corps/', '/DLI_Course/', '/Hello_Indonesia/', '/Study_Guides/'];
  for (const prefix of pdfPrefixes) {
    if (reqUrl.startsWith(prefix)) {
      const relPdf = prefix === '/pdf/' ? reqUrl.slice('/pdf/'.length) : reqUrl.slice(1);
      const pdfPath = safeResolve(VAULT_DIR, relPdf);
      if (!pdfPath) {
        sendError(res, 403, 'Forbidden');
        return;
      }
      if (fs.existsSync(pdfPath) && fs.statSync(pdfPath).isFile()) {
        serveStreamWithRange(req, res, pdfPath, 'application/pdf');
        return;
      }
      sendError(res, 404, 'Not Found');
      return;
    }
  }

  sendError(res, 404, 'Not Found: ' + reqUrl);
});

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}/ and http://localhost:${PORT}/`);
  });
}

module.exports = { server, safeResolve };
