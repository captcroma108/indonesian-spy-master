# Coding Conventions

**Analysis Date:** 2026-11-30

## File & Module Patterns

**Dual-Target HTML:**
- `index.html` and `course_30days.html` must remain identical (`6,509` lines). `index.html` is used by GitHub Pages and `sw.js`, while `server.js` serves `course_30days.html`.

**Data Module Guard (`curriculum_data.js`):**
- Declares top-level `const comprehensive30Days = [...]` for browser `<script>` inclusion, followed by a CommonJS export guard for Node.js tooling:
  ```js
  if (typeof module !== "undefined" && module.exports) {
    module.exports = comprehensive30Days;
  }
  ```

## JavaScript Conventions (`index.html` / `course_30days.html`)

**Two Inline `<script>` Blocks:**
1. **Mission Vault & PWA Script (lines 1313–1654):** Uses `const`/`let`, template literals, `async/await` (`downloadAllVaultData()`, `playCardAudio()`), and `DOMContentLoaded` listeners.
2. **Pimsleur Practice Suite Script (lines 1657–6506):** Embeds `var pimsleurSuiteGlobal = {...}` followed by ES5-style `var` declarations and string concatenation (`'...' + ...`).

**Global State Variables:**
- `activeDayIdx` (`let`, default `0`) - 0-based index into `comprehensive30Days`
- `activeWaveIdx` (`let`, default `0`) - `0..4` for Waves 1–5, `-1` for "View All 100 at Once"
- `cardAudioPlayer` (`const`) - `<audio id="cardAudio">` element
- `window.activeWordAudio` - Lazily created singleton `Audio()` instance in `playCardAudio()`
- `pimsleurSuiteGlobal` (`var`) - Dictionary keyed `"1"`–`"30"`
- `activePimDay` (`var`, default `1`) - 1-based Pimsleur lesson number
- `currentPlatformSegment` (`var`, default `'mission'`) - `'mission'` or `'pimsleur'`

**Persistence (`localStorage`):**
- `'indo_vault_synced'` (`'true'`) - Set by `downloadAllVaultData()` and checked on `DOMContentLoaded` to update `#btnSyncAll` and `#syncStatusText`.

**DOM & Event Binding:**
- Inline `onclick` / `onchange` attributes call global functions (`toggleDrawer`, `selectDay`, `prevDay`, `nextDay`, `switchPlatformSegment`, `switchWave`, `playCardAudio`, `downloadAllVaultData`, `selectPimLesson`, `switchPimTool`, `flipAllPimCards`, `checkQuizAnswer`).
- `selectDay` is wrapped/monkey-patched (lines 1335–1344) to keep `#mobileDaySelect` synchronized and auto-close the mobile drawer.

## Naming & Styling Conventions

**Identifiers:**
- DOM IDs use `camelCase` (`missionStage`, `pimsleurSuiteStage`, `tabBtnMission`, `tabBtnPimsleur`, `btnDrawerOpen`, `drawerOverlay`, `mobileDaySelect`, `sidebarList`, `sectorsContainer`, `waveTabsList`, `pimDayDropdown`, `pimCardsGrid`).
- CSS classes use `kebab-case` (`platform-header`, `tab-btn-main`, `btn-menu-drawer`, `day-nav-item`, `wave-nav-container`, `word-card`, `pim-tool-btn`).

**CSS & Material You (M3) Layering:**
- Base dark `:root` variables (lines 14–26) are overridden at the bottom of `<style>` (lines 834–1051) with Material You tokens (`--bg: #141218`, `--sidebar: #1d1b20`, `--card: #211f26`, `--border: #36343b`, `--accent: #d0bcff`, `--m3-surface-container: #2b2930`, `--m3-primary-container: #4f378b`) using `!important` overrides for pill radii (`16px`–`28px`).
- Mobile breakpoint at `@media (max-width: 900px)` collapses `.cards-grid` to `1fr`, converts `<aside>` into a fixed slide-out drawer (`left: -340px` -> `aside.open`), and reveals `.btn-menu-drawer` and `.mobile-quick-day`.

**Audio Path Normalization:**
- `curriculum_data.js` stores `audio: "/native-audio/<file>.mp3"`.
- `playCardAudio(src)` normalizes via `src.split('/').pop()` to `'native_audio/' + filename` for relative GitHub Pages and `CacheStorage` (`indo-vault-v3`) compatibility.
- `sw.js` matches both `'native_audio/'` and `'native-audio/'`.

---

*Conventions analysis: 2026-11-30*
