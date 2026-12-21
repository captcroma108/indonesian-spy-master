# Codebase Structure

**Analysis Date:** 2026-11-30

## Directory Layout

```
Indonesian_Learning_Vault/
├── index.html                      # Production PWA entry point (GitHub Pages)
├── course_30days.html              # Byte-identical copy served by server.js
├── curriculum_data.js              # 30-day curriculum dataset (comprehensive30Days)
├── audio_manifest.json             # 544 relative native_audio/*.mp3 paths
├── pimsleur_suite_master.json      # Source JSON for Pimsleur Lessons 1-30 suite
├── pimsleur_data.json              # Legacy Pimsleur audioMap + drills JSON
├── manifest.json                   # PWA Web App Manifest
├── sw.js                           # Service Worker (indo-vault-v3)
├── server.js                       # Local Node.js HTTP server (port 8080)
├── package.json / package-lock.json
├── icon-192.png / icon-512.png     # PWA app icons
├── Indonesian_Master.apk           # Prebuilt Android APK (16.4 MB)
├── Indonesian_Spy_Master_Deck.apkg # Anki flashcard deck (345 KB)
├── cloudflared.exe                 # Cloudflare Tunnel binary (gitignored)
├── PUSH_TO_GITHUB.bat              # Git push helper
├── pixel_studio.html               # Pixel APK UI Design Studio showcase
├── [prototype HTML pages]          # blueprint.html, day1_master.html, flashcard_app.html, etc.
├── [root maintenance/QA scripts]   # ~45 .js scripts, check_tags.ps1, HTML snapshots, PNGs
├── dli_audio/                      # 30 DLI MP3 tracks (32.73 MB) for GitHub Pages
├── native_audio/                   # 778 Indonesian phrase MP3s (14.55 MB)
├── pimsleur_audio/                 # 31 Pimsleur MP3s (307.35 MB) for GitHub Pages
├── DLI_Course/                     # Source DLI manuals, workbooks, audio & PDFs (199 files, 212.44 MB)
├── Pimsleur_Course/                # Gitignored source mirror (PIMSELUR/*.mp3, 31 files, 307.35 MB)
├── Peace_Corps/                    # 3 Peace Corps Indonesian PDFs (12.80 MB)
├── Hello_Indonesia/                # 3 Hello Indonesia PDFs (0.23 MB)
├── Study_Guides/                   # 2 Phase 1 / FSI study guide PDFs (1.50 MB)
├── RESTORE_POINT_BACKUP/           # Gitignored .bak snapshots (9 files)
├── scratch/                        # Gitignored generator scripts & screenshots (27 files)
└── node_modules/                   # Gitignored npm packages (4,036 files)
```

## Key File Purposes

**Primary Application:**
- `index.html` & `course_30days.html` (`175,940` B, `6,509` lines): Main 30-day immersion & Pimsleur 6-in-1 PWA.
- `curriculum_data.js` (`295,697` B, `5,271` lines): 30-day structured lessons, rules, DLI tape mappings, and 3,000 phrase items.
- `audio_manifest.json` (`21,254` B): List of 544 audio files for batch offline caching.
- `sw.js` (`2,165` B) & `manifest.json` (`508` B): Offline PWA caching and installability metadata.
- `server.js` (`6,798` B): Local development HTTP server (`http://localhost:8080/`).

**Secondary / Prototype HTML Pages:**
- `pixel_studio.html` (`31,436` B): Material You / Pixel APK UI concept gallery (`/pixel-studio`).
- `day1_master.html` (`19,210` B): Standalone Day 1 prototype.
- `kid_breakdown.html` (`17,636` B): Syllable/phonetic breakdown prototype.
- `Indonesian_Spy_Master_App.html` (`16,959` B): Web Speech API prototype.
- `vault_breakdown.html` (`16,244` B): 3-Book Vault breakdown prototype.
- `spy_tactical.html` (`12,536` B): Tactical crash course prototype.
- `blueprint.html` (`12,227` B): Curriculum blueprint overview.
- `flashcard_app.html` (`10,393` B): Standalone Day 1 flashcard prototype.
- `test_voice.html` (`568` B): Browser `speechSynthesis` voice inspector.

**Data & UI Build Scripts (Root):**
- `gen_manifest.js` - Scans `curriculum_data.js` to write `audio_manifest.json`.
- `build_pimsleur_data.js` - Generates `pimsleur_data.json`.
- `build_pimsleur_suite_data.js` - Generates `pimsleur_suite_master.json`.
- `inline_pimsleur_suite.js` - Inlines `pimsleur_suite_master.json` into `course_30days.html`.
- `fix_gh_relative_paths.js` - Converts absolute root paths to relative paths in `index.html` and `course_30days.html`.
- `assemble_clean_app.js`, `assemble_clean_ui.js`, `rebuild_perfect_ui.js`, `update_course_html.js`, `apply_*.js`, `fix_*.js`, `patch_layout.js` - Historical UI assembly and patching scripts.

---

*Structure analysis: 2026-11-30*
