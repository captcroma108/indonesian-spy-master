# Technical Concerns & Debt

**Analysis Date:** 2026-11-30

## 1. Local Server vs. GitHub Pages Route Mismatch (Broken Local Audio)

- `index.html` / `course_30days.html` was patched by `fix_gh_relative_paths.js` to use relative paths for GitHub Pages:
  - `dli_audio/<file>` (`index.html:1204,1511`)
  - `pimsleur_audio/<file>` (`index.html:1247,6401`)
  - `native_audio/<file>` (`index.html:1587`)
- `server.js` only maps hyphenated routes (`/dli-audio/`, `/pimsleur-audio/`, `/native-audio/`) and has no generic static file fallback (`server.js:186-187` returns `404`). Running `node server.js` locally returns `404` for all audio requests made by `index.html` / `course_30days.html`.
- Conversely, `curriculum_data.js` (`lines 13, 18, 23`) and `index.html:1530` still reference `/pdf/...` and `/native-audio/...` root-absolute paths, and `manifest.json:5` uses `"start_url": "/"`, which do not align with GitHub Pages' `/indonesian-spy-master/` subpath. Additionally, `DLI_Course/` and `Hello_Indonesia/` are untracked in Git, so `/pdf/DLI_Course/...` and `/pdf/Hello_Indonesia/...` 404 on GitHub Pages.

## 2. Security & Input Validation Risks (`server.js` & `index.html`)

- **Path Traversal in `server.js`:** `server.js:9` decodes `req.url` and `server.js:107,143,159,174` join user-supplied suffixes with `VAULT_DIR` via `path.join(...)` (especially `/pdf/` at `server.js:174`) without `path.resolve()` + `startsWith(VAULT_DIR)` containment checks. Combined with `0.0.0.0:8080` binding (`server.js:190`) and `cloudflared.exe` tunneling, this exposes arbitrary file reads.
- **No Security Headers:** Neither `server.js` nor `index.html` sets `Content-Security-Policy` or `X-Content-Type-Options`.
- **Unescaped `innerHTML`:** `index.html` (`lines 1329, 1365, 1405, 1410, 1425, 1461, 1516, 1526, 1561, 6379, 6408, 6427, 6442, 6458`) and `pixel_studio.html:884` assign template strings to `innerHTML` without HTML escaping (including `err.message` at `index.html:1410` and `onclick="playCardAudio('${it.audio}')"` at `index.html:1569`).

## 3. Runtime Memory & Service Worker Caching Issues

- **Blob URL Leak:** `index.html:1604` creates `URL.createObjectURL(blob)` on every cached phrase playback without calling `URL.revokeObjectURL(...)`.
- **Range Request / SW Mismatch:** `server.js:113,149,165` advertises `Accept-Ranges: bytes` without implementing `Range` header slicing, and `sw.js:55` only caches `200` responses (not `206` partial content).

## 4. Fragile Patch-Script Build Pipeline & Duplication

- `index.html` and `course_30days.html` are byte-for-byte identical (`175,940` bytes) and both are tracked in Git; editing one without syncing the other causes drift between GitHub Pages and `server.js`.
- Over 20 root scripts (`assemble_clean_app.js`, `assemble_clean_ui.js`, `rebuild_perfect_ui.js`, `apply_*.js`, `fix_*.js`, `patch_layout.js`, `update_course_html.js`, `inline_pimsleur_suite.js`) mutate `course_30days.html` in place or rebuild it from `RESTORE_POINT_BACKUP/*.bak`. Running an older script risks overwriting newer fixes or desyncing the inlined 4,680-line `pimsleurSuiteGlobal` block.
- Hardcoded Windows paths (`C:\Users\captc\Indonesian_Learning_Vault`, `C:\Program Files\Google\Chrome\Application\chrome.exe`) appear throughout `server.js:6`, `PUSH_TO_GITHUB.bat:3`, and root scripts.

## 5. Repository Bloat & `.gitignore` Gaps

- **Root Clutter:** 107 files in the workspace root, including ~45 one-off `.js` patch/diagnostic scripts, 23 `screen_*.png` / `scratch_*.png` screenshots, and 10+ DOM snapshot HTML files (`check_*.html`, `rendered_dom*.html`, `gh_pages_dom.html`).
- **Large Binaries in Git:** 839 `.mp3` files (~354.63 MB across `pimsleur_audio/`, `dli_audio/`, `native_audio/`) and 5 `.pdf` files (~14.99 MB) are committed directly in Git.
- **Unignored Untracked Artifacts:** `Indonesian_Master.apk` (`16.4 MB`), `Indonesian_Master.apk.idsig`, `Indonesian_Spy_Master_Deck.apkg` (`345 KB`), `DLI_Course/` (`212 MB`), `Hello_Indonesia/`, `scratch_*.png`, `gh_pages_dom.html`, and `test_pimsleur_live.html` are untracked and missing from `.gitignore`.
- **Stale `.gitignore` Rule:** `.gitignore:16` ignores `DLI_Indonesian/` (which does not exist) instead of `DLI_Course/`.

---

*Concerns audit: 2026-11-30*
