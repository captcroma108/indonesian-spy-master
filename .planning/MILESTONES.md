# Milestones: Indonesian Learning Vault

## v1.0 — Hardening, Canonical Structure, QA & Core Learning Features (Complete: 2026-12-01)

- **Phase 1: Parity, Security & Runtime Hardening** (`FIX-01`..`FIX-06`) — Unified relative paths across `server.js`, `curriculum_data.js`, `manifest.json`, `index.html`; added `Range` 206 streaming, `safeResolve()` path-traversal protection, `indo-vault-v4` cache, blob URL revocation, and XSS-safe rendering.
- **Phase 2: Repo Cleanup & Canonical Structure** (`CLEAN-01`..`CLEAN-04`) — Deduplicated `course_30days.html` into `index.html`, externalized `pimsleur_suite_data.js`, archived 43 legacy scripts and removed 34 temporary files, updated `.gitignore`.
- **Phase 3: Automated Verification & npm Scripts** (`QA-01`..`QA-02`) — Added `npm start` / `npm test` and `node --test` suite in `tests/*.test.js`.
- **Phase 4: Learning Features** (`FEAT-01`..`FEAT-04`) — Added progress tracking, SRS due-cards review, speed/loop/auto-play audio controls, and Mission Vault recall quizzes.
- **Bonus Addition:** Built **Native Casual (Bahasa Gaul)** trainer (`gaul_data.js`, `#tabBtnGaul`, `#gaulStage`, `id-ID` TTS, Formal → Native quiz).
