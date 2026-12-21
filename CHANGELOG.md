# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - 2026-12-21

### Added
- Original deep sea slate/teal glassmorphic UI with reactive phase glow (mint / amber / iris) and centered desktop phone frame.
- High-DPI Canvas rhythm highway with horizon fade, tapered amber hold ribbons with center spine, rounded mint tap capsules, elliptical hit-dock ripples, burst sparkles, live hold progress fill, and tap-to-pulse manual ripples.
- Dual synchronized companion visualizers: layered organic arch SVG and double-ring concentric breathing iris.
- Three-stage training plan (57 reps total): `轻快唤醒` (10), `交替律动` (21), and `稳态耐力` (26), supporting full-session or single-stage mode and mid-session stage jumping.
- Settings sheet persisted in `localStorage` (`coreflow_prefs_v1`): hold duration scale (`0.8x / 1.0x / 1.25x`) and rest interval scale (`0.85x / 1.0x / 1.25x`).
- 3-2-1 countdown ring, stage transition toast banner, Web Audio synthesized cues, mobile vibration feedback, playback speed cycling (`0.75x / 1.0x / 1.25x`), `-5s / +5s` seeking, desktop `Space` play/pause shortcut, and completion summary view.
- Local 7-day check-in streak bar (`coreflow_history_v1`) with zero backend dependency and zero tracking scripts.
- PWA manifest (`start_url: "/"`, `scope: "/"`) and inline SVG brand icon / favicon.
- Cloudflare Workers static asset entry (`src/index.js`) with security headers, `Cache-Control` policy (`no-cache` for HTML, `public, max-age=86400` for other assets), and `/health` JSON endpoint.
- GitHub Actions auto-deploy workflow template (`docs/deploy.yml`), bilingual README (`README.md` / `README.en.md`), SVG header banner, and real UI screenshots.
