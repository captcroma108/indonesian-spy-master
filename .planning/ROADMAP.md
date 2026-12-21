# Roadmap: Indonesian Learning Vault

## v1.0 — Hardening, Canonical Structure, QA & Core Features (Complete)

- [x] **Phase 1: Parity, Security & Runtime Hardening** (`FIX-01`..`FIX-06`) — Complete 2026-11-30
- [x] **Phase 2: Repo Cleanup & Canonical Structure** (`CLEAN-01`..`CLEAN-04`) — Complete 2026-11-30
- [x] **Phase 3: Automated Verification & npm Scripts** (`QA-01`..`QA-02`) — Complete 2026-11-30
- [x] **Phase 4: Learning Features (Progress, SRS, Audio & Quiz)** (`FEAT-01`..`FEAT-04`) — Complete 2026-11-30

---

## v2.0 — Native Fluency & Live Deployment

- [ ] **Phase 5: Shadowing Recorder & Daily Streak** - Add `MediaRecorder` voice comparison recorder and `localStorage` daily speaking streak tracker.
- [ ] **Phase 6: Multi-Turn Casual Dialogues & v2.0 Tests** - Expand `gaul_data.js` with multi-turn street dialogues (formal vs. casual toggle + TTS) and extend `tests/*.test.js`.
- [ ] **Phase 7: Live GitHub Pages Deployment** - Commit and push all v1.0 + v2.0 updates to `origin main` and verify live deployment.

### Phase 5: Shadowing Recorder & Daily Streak
**Goal**: Learners can record and replay their own Indonesian pronunciation alongside native audio and track daily study streaks.
**Requirements**: `FLU-01`, `FLU-02`
**Success Criteria**:
1. Compact shadowing recorder bar in `index.html` records via `MediaRecorder`, plays back the user's audio, and revokes blob URLs cleanly.
2. Daily streak counter and today's practice count persist in `localStorage` and display in `#vaultProgressBar`.

### Phase 6: Multi-Turn Casual Dialogues & v2.0 Tests
**Goal**: Learners can practice realistic multi-turn Indonesian conversations with casual vs. textbook comparisons and TTS playback.
**Requirements**: `FLU-03`, `DEP-01`
**Success Criteria**:
1. `gaul_data.js` includes multi-turn dialogue scenarios rendered in `#gaulStage` with formal/casual toggle and `id-ID` TTS playback.
2. `npm test` validates all new data structures and UI hooks with 100% pass rate.

### Phase 7: Live GitHub Pages Deployment
**Goal**: All changes are committed and pushed to `origin main` for GitHub Pages.
**Requirements**: `DEP-02`
**Success Criteria**:
1. Clean `git status`, committed milestone changes, and successful push to `origin main`.

## Progress

| Phase | Milestone | Status | Completed |
| --- | --- | --- | --- |
| 1–4. v1.0 Hardening, Cleanup, QA & Core Features | v1.0 | Complete | 2026-12-01 |
| 5. Shadowing Recorder & Daily Streak | v2.0 | Not started | - |
| 6. Multi-Turn Casual Dialogues & v2.0 Tests | v2.0 | Not started | - |
| 7. Live GitHub Pages Deployment | v2.0 | Not started | - |
