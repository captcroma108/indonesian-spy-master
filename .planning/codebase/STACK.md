# Technology Stack

**Analysis Date:** 2026-11-30

## Languages

**Primary:**
- JavaScript (ES6+ and ES5 patterns) - Frontend application logic, data modules (`curriculum_data.js`), local Node.js server (`server.js`), Service Worker (`sw.js`), and root build/patch scripts
- HTML5 - Single-page PWA (`index.html`, `course_30days.html`), secondary prototypes (`pixel_studio.html`, `flashcard_app.html`, `Indonesian_Spy_Master_App.html`, etc.)
- CSS3 - Material You / Material 3 dark theme with CSS custom properties and responsive media queries inline in `index.html` / `course_30days.html`

**Secondary:**
- PowerShell - MP3 tag inspection (`check_tags.ps1`) and PWA icon generation (`scratch/make_icons.ps1` using `System.Drawing`)
- Windows Batch - Git push helper (`PUSH_TO_GITHUB.bat`)

## Runtime

**Environment:**
- Node.js `v24.20.0`
- npm `11.19.0`

**Package Manager:**
- npm (`package.json`, `package-lock.json` lockfileVersion `3`)
- Note: `package.json` contains only `dependencies` (no `name`, `version`, or `scripts` fields).

## Dependencies

**Declared (`package.json` / `package-lock.json`):**
- `anki-apkg-export` `^5.0.0` (`5.0.0`) - Generates `.apkg` Anki flashcard decks (`Indonesian_Spy_Master_Deck.apkg`)
- `archiver` `^8.0.0` (`8.0.0`) - Archive creation utility
- `pdf-parse` `^2.4.5` (`2.4.5`) - PDF text extraction (pulls in `pdfjs-dist` `5.4.296` and `@napi-rs/canvas` `0.1.80`)
- `sql.js` `^1.17.0` (`1.17.0`) - SQLite compiled to WebAssembly (used with Anki `.apkg` generation)

**Unlisted in `package.json` (present in `node_modules/`):**
- `puppeteer`, `puppeteer-core` - Installed on disk but not declared in `package.json` or `package-lock.json`

## Backend & Local Server

**Server:**
- `server.js` - Zero-dependency Node.js `http`, `fs`, and `path` server listening on `0.0.0.0:8080`
- Serves HTML views (`course_30days.html`, `pixel_studio.html`), JSON/JS data (`curriculum_data.js`, `audio_manifest.json`, `pimsleur_suite_master.json`, `pimsleur_data.json`), PWA assets (`manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`), downloadable artifacts (`/download-deck`, `/download-apk`), audio (`/native-audio/*`, `/dli-audio/*`, `/pimsleur-audio/*`), and PDFs (`/pdf/*`).

## Frontend & UI

**Architecture:**
- Zero external JS/CSS frameworks or bundlers
- Inline CSS + Material You (M3) dark theme tokens (`--bg: #141218`, `--sidebar: #1d1b20`, `--card: #211f26`, `--accent: #d0bcff`, `--m3-primary-container: #4f378b`)
- Two-segment SPA (`#missionStage` and `#pimsleurSuiteStage`) in `index.html` / `course_30days.html`
- `curriculum_data.js` loaded as a global script (`const comprehensive30Days`) with a CommonJS `module.exports` guard
- `pimsleurSuiteGlobal` inlined directly into `index.html` / `course_30days.html` from `pimsleur_suite_master.json`

## PWA & Offline Storage

- **Manifest:** `manifest.json` (`name: "Indonesian Spy Master"`, `short_name: "IndoMaster"`, `display: "standalone"`, `start_url: "/"`)
- **Service Worker:** `sw.js` (`CACHE_NAME = 'indo-vault-v3'`), Cache-First strategy pre-caching `./`, `index.html`, `curriculum_data.js`, `manifest.json`, `audio_manifest.json` and runtime-caching audio/HTML/JS
- **Client Storage:** `CacheStorage` (`indo-vault-v3`) for 1-click offline audio sync (`downloadAllVaultData()`), `localStorage` (`indo_vault_synced`) for sync state

## Mobile Packaging (Android APK)

- **Artifact:** `Indonesian_Master.apk` (16,427,485 bytes) and `Indonesian_Master.apk.idsig` (136,739 bytes)
- **APK Build Stack (from APK metadata):**
  - Android Gradle Plugin `8.9.1`
  - Kotlin + AndroidX (`androidx.appcompat`, `androidx.browser`, `androidx.core:core-ktx`, `androidx.activity`, `androidx.fragment`, `androidx.lifecycle`, `kotlinx-coroutines`)
  - Bundles offline web assets under `assets/` (`index.html`, `curriculum_data.js`, `native_audio/*.mp3`)

## QA & Automation Tooling

- **Browser Visual QA:** Headless Google Chrome CLI (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless --disable-gpu --screenshot=...`) invoked via `child_process.execSync` in `take_screenshots.js`, `clean_and_verify_all.js`, `capture_pimsleur_shots.js`, `test_pimsleur_view_direct.js`
- **Playwright Stub:** `check_pw.js` checks for `playwright` (not installed)
- **Syntax/DOM Checks:** Ad-hoc Node.js scripts (`final_verify.js`, `diagnose_both_views.js`, `inspect_mission_stage.js`)

---

*Stack analysis: 2026-11-30*
