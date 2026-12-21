# External Integrations

**Analysis Date:** 2026-11-30

## External CDNs

**Google Fonts (`https://fonts.googleapis.com`, `https://fonts.gstatic.com`):**
- Used in `index.html` / `course_30days.html`, `pixel_studio.html`, `flashcard_app.html`, and `blueprint.html`
- Fonts loaded: `Plus Jakarta Sans` (400, 600, 700, 800), `JetBrains Mono` (600, 700), `Noto Sans Devanagari` (600, 700, 800), `Inter` (400, 500, 600, 700, 800)
- No external JS or CSS library CDNs are used.

## Text-to-Speech (TTS) & Audio Services

**Google Translate TTS (Build-time / Batch Download):**
- `scratch/download_all_audios.js` and `scratch/download_day1_audios.js` fetch Indonesian MP3 clips via Node `https.get` from:
  `https://translate.google.com/translate_tts?ie=UTF-8&q=<text>&tl=id&client=tw-ob`
- Saved locally into `native_audio/` (778 MP3 files on disk; 544 referenced in `audio_manifest.json`).

**Web Speech API (Prototype Pages):**
- `Indonesian_Spy_Master_App.html` uses `window.speechSynthesis` / `SpeechSynthesisUtterance` (`lang = 'id-ID'`, `rate = 0.85`).
- `test_voice.html` enumerates `window.speechSynthesis.getVoices()` filtered for `id` / `indonesia`.
- The main `index.html` / `course_30days.html` app uses pre-generated local MP3s via `HTMLAudioElement` (`new Audio()`) and `CacheStorage` blob URLs rather than Web Speech API.

## Hosting & Deployment

**GitHub & GitHub Pages:**
- Remote: `https://github.com/captcroma108/indonesian-spy-master.git` (branch `main`)
- Push script: `PUSH_TO_GITHUB.bat` (`git push -u origin main`)
- Live GitHub Pages URLs (per `README.md`):
  - Main app: `https://captcroma108.github.io/indonesian-spy-master/`
  - Pixel Studio: `https://captcroma108.github.io/indonesian-spy-master/pixel_studio.html`

**Cloudflare Tunnel:**
- `cloudflared.exe` (`55,470,800` bytes, `cloudflared version 2026.11.2`) present in workspace root (gitignored) to expose local `server.js` (port `8080`).

## File Formats & Course Material Sources

**Anki Deck Export (`.apkg`):**
- Built using `anki-apkg-export@5.0.0`, `sql.js@1.17.0`, and `archiver@8.0.0`
- Artifact: `Indonesian_Spy_Master_Deck.apkg` (`345,915` bytes; contains `collection.anki2`, `media`, and 28 audio entries)
- Served by `server.js` at `/download-deck` and `/Indonesian_Spy_Master_Deck.apkg`

**PDF Course Materials:**
- Source archives in `DLI_Course/`, `Peace_Corps/` (`Peace_Corps_Buku_1.pdf`–`3.pdf`), `Hello_Indonesia/` (`BI-Course-eBook.pdf`, `Pronunciation.pdf`, `Vocab-1.pdf`), and `Study_Guides/` (`Indonesian_Phase1_Bklt_2011.pdf`, `li-free-study-guides.pdf`)
- Parsed offline using `pdf-parse@2.4.5`
- Served locally by `server.js` under `/pdf/*`

---

*Integration audit: 2026-11-30*
