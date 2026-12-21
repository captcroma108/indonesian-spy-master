# Architecture

**Analysis Date:** 2026-11-30

## Pattern Overview

**Overall:** Static Single-Page Dual-Academy PWA with an optional local Node.js HTTP server and an ad-hoc script-based HTML assembly pipeline.

**Key Characteristics:**
- **Dual-entry identical HTML:** `index.html` (for GitHub Pages) and `course_30days.html` (served by `server.js`) are byte-for-byte identical (`175,940` bytes, `6,509` lines).
- **Zero-bundler runtime:** All markup, styles, and application logic live inline in `index.html` / `course_30days.html`, paired with `<script src="curriculum_data.js"></script>`.
- **Inlined Pimsleur dataset:** `pimsleur_suite_master.json` is embedded directly into `index.html` / `course_30days.html` (lines 1658–6340) as `var pimsleurSuiteGlobal` by `inline_pimsleur_suite.js`, eliminating runtime JSON fetches for Pimsleur drills.
- **Offline-first PWA:** `sw.js` (`indo-vault-v3`) and `downloadAllVaultData()` batch-cache all 544 phrase MP3s listed in `audio_manifest.json` into `CacheStorage`.

## Layers

**Presentation & UI (`index.html` / `course_30days.html`):**
- **Unified Master Header (`.platform-header`):** Sticky top bar with mobile drawer toggle (`#btnDrawerOpen`), quick day navigation (`#mobileDaySelect`, `prevDay()`, `nextDay()`), and segment tabs (`#tabBtnMission`, `#tabBtnPimsleur`).
- **Sidebar (`<aside>` / `#sidebarList`):** 30-day navigation list on desktop; slides out as a fixed drawer (`z-index: 1005`) on viewports `<= 900px`.
- **Segment 1 — 30-Day Mission Vault (`#missionStage`):**
  - Renders active day metadata (`comprehensive30Days[activeDayIdx]`), DLI tape player (`#tapePlayer`), study material PDF links, 1-click offline sync button (`#btnSyncAll`), and 5 wave tabs (`activeWaveIdx` `0..4`, or `-1` for all 100 phrases).
  - Phrase cards display Indonesian text, Devanagari (`hi`) phonetic hint, English meaning, memory hook, and audio playback via `playCardAudio()`.
- **Segment 2 — Pimsleur Official Practice Suite (`#pimsleurSuiteStage`):**
  - Lesson 1–30 selector (`#pimDayDropdown`), 30-minute MP3 player (`#pimAudioPlayer`), and 4 interactive practice modes toggled by `switchPimTool()`: Audio Flashcards (`cards`), Quick Match MCQ (`quick`), Speak Easy Dialogue (`speak`), and Reading Phonics (`read`).

**Data Layer:**
- `curriculum_data.js` (`295,697` bytes, `5,271` lines): Defines `comprehensive30Days` (30 day objects, each with 5 sectors of 20 items = 3,000 curriculum items, DLI tape reference, and PDF study links).
- `audio_manifest.json` (`21,254` bytes): JSON array of 544 unique `native_audio/*.mp3` paths generated from `curriculum_data.js` by `gen_manifest.js`.
- `pimsleur_suite_master.json` (`113,267` bytes): Source JSON for `pimsleurSuiteGlobal` (lessons `"1"`–`"30"`), built by `build_pimsleur_suite_data.js`.
- `pimsleur_data.json` (`48,926` bytes): Earlier Pimsleur data format (`audioMap` + `drills`) built by `build_pimsleur_data.js`; superseded by `pimsleur_suite_master.json`.

**Local Server (`server.js`):**
- Pure Node.js HTTP server on `0.0.0.0:8080` serving HTML pages, PWA assets, downloadable `.apkg`/`.apk` files, PDFs (`/pdf/*`), and audio streams (`/native-audio/*`, `/dli-audio/*`, `/pimsleur-audio/*`).

## Data Flow

1. **App Boot:**
   - Browser loads `index.html` (or `course_30days.html` via `server.js`) and `curriculum_data.js`.
   - `DOMContentLoaded` registers `sw.js`, populates `#sidebarList` and `#mobileDaySelect`, checks `localStorage.getItem('indo_vault_synced')`, and calls `renderMain()` for Day 1 (`activeDayIdx = 0`, `activeWaveIdx = 0`).
2. **Phrase Audio Playback (`playCardAudio(src)`):**
   - Extracts filename via `src.split('/').pop()` -> constructs relative path `native_audio/<file>`.
   - Opens `CacheStorage` (`indo-vault-v3`) and checks `native_audio/<file>`, `/native_audio/<file>`, and `src`.
   - On cache hit: creates a blob URL (`URL.createObjectURL(blob)`) and plays via `window.activeWordAudio`.
   - On cache miss: plays `native_audio/<file>` directly over network (and `sw.js` caches it on HTTP 200).
3. **1-Click Offline Sync (`downloadAllVaultData()`):**
   - Fetches `audio_manifest.json`, iterates in batches of 10, fetches each MP3, and stores it in `CacheStorage` (`indo-vault-v3`). Sets `localStorage.setItem('indo_vault_synced', 'true')`.
4. **DLI & Pimsleur Long-Form Audio:**
   - `renderMain()` sets `#tapePlayer.src = 'dli_audio/' + encodeURIComponent(d.tape)`.
   - `renderPimsleurSuite()` sets `#pimAudioSource.src = 'pimsleur_audio/' + dData.audio`.

## Build & Assembly Pipeline

Instead of a bundler, the codebase was assembled via sequential Node.js transformation scripts in the root directory:
- `gen_manifest.js` -> extracts audio paths from `curriculum_data.js` into `audio_manifest.json`
- `build_pimsleur_suite_data.js` -> generates `pimsleur_suite_master.json`
- `assemble_clean_app.js` / `assemble_clean_ui.js` / `rebuild_perfect_ui.js` -> reconstruct `course_30days.html` from `RESTORE_POINT_BACKUP/*.bak`
- `inline_pimsleur_suite.js` -> embeds `pimsleur_suite_master.json` into `course_30days.html`
- `fix_gh_relative_paths.js` -> converts root-absolute asset URLs to relative paths in both `index.html` and `course_30days.html`

---

*Architecture analysis: 2026-11-30*
