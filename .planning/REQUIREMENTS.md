# Requirements: Indonesian Learning Vault (v2.0)

**Defined:** 2026-12-01
**Core Value:** Help the learner speak Indonesian like a native as fast as possible, with zero-friction offline/online parity across local Node.js and GitHub Pages.

## v2.0 Milestone Requirements — Native Fluency & Live Deployment

### Spoken Fluency & Shadowing

- [ ] **FLU-01**: Built-in **Shadowing & Voice Recorder** (`MediaRecorder` API) accessible in Mission Vault and Native Casual (Gaul) so the learner can record their own voice, play it back immediately, and compare rhythm/pronunciation against native audio.
- [ ] **FLU-02**: **Daily Streak & Speaking Goal Tracker** persisted in `localStorage` (tracks consecutive study days, phrases/cards practiced today, and displays a compact streak badge in the header/progress bar).
- [ ] **FLU-03**: **Multi-Turn Casual Dialogues** in `gaul_data.js` and `#gaulStage` (real-world Jakarta street/cafe/chat scenarios with speaker turns, formal vs. casual toggle, and `id-ID` TTS playback).

### Live Deployment & Verification

- [ ] **DEP-01**: **Automated v2.0 Verification** — extend `tests/*.test.js` to validate v2.0 UI hooks, dialogue schema, and script syntax.
- [ ] **DEP-02**: **GitHub Pages Live Deployment** — stage, commit, and push v1.0 + v2.0 changes to `origin main` so `https://captcroma108.github.io/indonesian-spy-master/` is live and up to date.

## Traceability

| Requirement | Phase | Status |
| --- | --- | --- |
| FLU-01, FLU-02 | Phase 5: Shadowing Recorder & Daily Streak | Pending |
| FLU-03, DEP-01 | Phase 6: Multi-Turn Casual Dialogues & Tests | Pending |
| DEP-02 | Phase 7: Live GitHub Pages Deployment | Pending |

*(v1.0 requirements `FIX-01`..`FIX-06`, `CLEAN-01`..`CLEAN-04`, `QA-01`..`QA-02`, `FEAT-01`..`FEAT-04` are archived in [MILESTONES.md](MILESTONES.md).)*
