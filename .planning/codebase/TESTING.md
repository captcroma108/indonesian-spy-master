# Testing & Verification

**Analysis Date:** 2026-11-30

## Test Runner Status

- There is **no formal test suite or test runner** (`npm test`, Jest, Vitest, or Playwright test specs) configured in `package.json`.
- `check_pw.js` probes for `playwright`, which is not installed in `package.json` / `package-lock.json`.

## Static & DOM Diagnostic Scripts

Located in the repository root and run manually with `node <script>.js` or `powershell`:

- `final_verify.js` - Extracts `<script>` blocks from `course_30days.html` and validates syntax via `new Function(code)`, then checks key DOM IDs (references some legacy IDs such as `appModeBar` and `pimsleurLabStage`).
- `diagnose_both_views.js` - Verifies `<main>`, `</main>`, `id="missionStage"`, and `id="pimsleurSuiteStage"` nesting indices and inspects `@media (max-width: 900px)` CSS.
- `diagnose_dom_details.js` - Counts occurrences of `pimsleurSuiteStage`, `pimsleurLabStage`, `pimsleur-section`, `switchMainSegment`, and `switchAppMode`.
- `diagnose_tab.js` - Compares index positions of `missionStage` vs `pimsleurLabStage`.
- `inspect_mission_stage.js` - Inspects preceding markup before `<div id="pimsleurSuiteStage"` to verify tag closure.
- `inspect_mobile_bar.js` - Searches for legacy `mobile-nav-bar` markup.
- `check_tags.ps1` - PowerShell script using `Shell.Application` COM to inspect MP3 metadata (`Name`, `Title`, `Track`, `Duration`) in `Pimsleur_Course\PIMSELUR`.

## Headless Chrome Visual Verification

Because Playwright is not installed, visual verification scripts invoke `C:\Program Files\Google\Chrome\Application\chrome.exe` via `child_process.execSync` against the running local server (`http://127.0.0.1:8080/`):

- **Standard flags:** `--headless --disable-gpu --window-size=... --screenshot=...`
- **Standard viewports:** Desktop (`1920x1080` or `1400x900`) and Mobile (`390x844`)
- **Scripts:**
  - `take_screenshots.js` - Captures `scratch/desktop_shot.png` and `scratch/mobile_shot.png`.
  - `clean_and_verify_all.js` - Checks `switchMainSegment` presence and captures `scratch/live_desktop.png` and `scratch/live_mobile.png`.
  - `capture_pimsleur_shots.js` - Writes a temporary `temp_pimsleur_test.html` defaulted to Pimsleur mode, screenshots `screen_pimsleur_desktop.png` and `screen_pimsleur_mobile.png`, then deletes the temp file.
  - `test_pimsleur_view_direct.js` - Temporarily backs up and mutates `course_30days.html` in place to default to Pimsleur mode, captures screenshots, and restores the backup.

## Warning on Mutating `check_*` Script

- `check_ui_pos.js` is **not** a read-only check: it mutates and overwrites `course_30days.html` in place (injecting legacy `btn-pimsleur-tab` / `togglePimsleurView()` markup). Do not run it as a diagnostic check.

---

*Testing audit: 2026-11-30*
