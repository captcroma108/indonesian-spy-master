# Indonesian Learning Vault

## What This Is

A zero-bundler, offline-first Indonesian language learning Progressive Web App (PWA) combining a 30-day immersion curriculum ("Mission Vault" with 3,000 phrases, Devanagari phonetic hints, memory hooks, DLI tapes, and PDF study guides) and a 30-lesson Pimsleur Official Practice Suite (MP3 lessons, flashcards, quick-match quizzes, dialogues, and reading phonics). It runs both as a static PWA on GitHub Pages (`https://captcroma108.github.io/indonesian-spy-master/`) and locally via `server.js`.

## Core Value

Reliable, offline-capable Indonesian immersion and spaced practice across both GitHub Pages and local Node.js hosting, with zero runtime audio/asset 404s and a clean, maintainable vanilla codebase.

## Context (Brownfield)

Mapped in [`.planning/codebase/`](codebase/ARCHITECTURE.md):
- **Primary entry point:** `index.html` and `course_30days.html` are currently byte-for-byte identical (`6,509` lines) with `pimsleurSuiteGlobal` inlined.
- **Data:** `curriculum_data.js` (`comprehensive30Days`), `audio_manifest.json` (544 `native_audio/*.mp3` paths), `pimsleur_suite_master.json`.
- **Known issues:** `server.js` serves `/native-audio/`, `/dli-audio/`, `/pimsleur-audio/` while `index.html` requests `native_audio/`, `dli_audio/`, `pimsleur_audio/`; `server.js` lacks path traversal protection on `/pdf/*`; `index.html` has a blob URL leak in `playCardAudio()` and unescaped `innerHTML` templates; root directory contains ~107 files of one-off patch scripts, DOM snapshots, and screenshots.

## Requirements

### Validated (v1.0)

- ✓ 30-day Mission Vault curriculum (`comprehensive30Days`, 5 waves × 20 phrases/day) — existing
- ✓ Pimsleur Official Practice Suite (Lessons 1–30 with MP3 player, flashcards, quick match, dialogue, reading) — existing
- ✓ Material You (M3) responsive desktop sidebar + mobile drawer UI — existing
- ✓ Service Worker (`sw.js`, `indo-vault-v4`) and 1-click offline audio sync — existing
- ✓ Local/GitHub Pages parity, `server.js` Range/traversal hardening, blob URL cleanup, XSS-safe rendering — v1.0
- ✓ Single canonical `index.html` with externalized `pimsleur_suite_data.js` and `gaul_data.js` — v1.0
- ✓ Automated `npm test` suite (`tests/*.test.js`, 9/9 passing) — v1.0
- ✓ Progress tracking, SRS due-cards review, audio speed/loop/auto-play, Mission Quiz, and Native Casual (Bahasa Gaul) trainer — v1.0

### Active (v2.0 — Native Fluency & Live Deployment)

- [ ] Built-in Shadowing & Voice Recorder (`MediaRecorder` API) to record and compare pronunciation against native audio
- [ ] Daily Streak & Speaking Goal tracker (`localStorage`)
- [ ] Multi-turn casual Indonesian (Bahasa Gaul) roleplay dialogues
- [ ] Live GitHub Pages deployment (`origin main`) and automated v2.0 verification

### Out of Scope

- Migrating to a JS framework (React/Vue/Svelte) or heavy bundler (Vite/Webpack) — keeping zero-bundler vanilla HTML/CSS/JS
- Removing offline PWA capability or `CacheStorage` support
- Rebuilding the Android APK (`Indonesian_Master.apk`) unless explicitly requested later

## Key Decisions

| Decision | Rationale | Outcome |
| --- | --- | --- |
| Keep zero-bundler vanilla HTML/CSS/JS | Preserves instant GitHub Pages static hosting and offline simplicity | Adopted |
| Target both GitHub Pages PWA and local `server.js` | User relies on both environments; paths and routes must work identically | Adopted |
| Add `package.json` npm scripts + automated checks | Replaces 45+ ad-hoc root scripts with repeatable commands | Adopted |

---
*Last updated: 2026-11-30 after initialization*
