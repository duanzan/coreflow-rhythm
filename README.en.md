<p align="center">
  <img src="docs/banner.svg" alt="CoreFlow Rhythm Banner" width="100%" />
</p>

<p align="center">
  <strong>A discreet, zero-dependency seated rhythm trainer packaged as a single HTML file and ready for Cloudflare Workers.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0.0-5eead4?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-60a5fa?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/dependencies-0-fcd38d?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers-f38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/PWA-ready-c4b5fd?style=flat-square" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/index.html-~66KB-8aa5a3?style=flat-square" alt="Bundle Size" />
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="#-deploy">Deploy</a> · <a href="#-preview">Preview</a>
</p>

---

## 💡 Why I Built This

- **Made for desk workers**: Break up long stretches of sitting with a ~2-minute guided rhythm session without leaving your chair.
- **Discreet by design**: Calm low-glare palette with optional silent visual mode or subtle vibration cues so it works in quiet spaces.
- **Zero app permissions**: Pure static web app / PWA with no camera, mic, location, or account sign-in required.

---

## 🖼️ Preview

<p align="center">
  <img src="docs/screenshots/hero-desktop.png" alt="Desktop home view" width="88%" />
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/training-track.png" alt="Canvas rhythm track with hold beam and particles" width="100%" /><br />
      <sub><strong>Active session</strong> · Tapered amber hold beam, sparkles, and dual visualizers</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/phase-switch.png" alt="Stage transition toast and countdown ring" width="100%" /><br />
      <sub><strong>Phase transition</strong> · Floating stage toast + 3-2-1 countdown ring</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/settings.png" alt="Settings sheet" width="100%" /><br />
      <sub><strong>Preferences</strong> · Hold duration and rest interval multipliers saved locally</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-fullscreen.png" alt="Mobile 390px fullscreen view" width="52%" /><br />
      <sub><strong>Mobile fullscreen</strong> · Responsive 390px layout, installable as a PWA</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/streak.png" alt="7-day streak bar" width="420" /><br />
  <sub><strong>7-day streak</strong> · Stored exclusively in browser <code>localStorage</code></sub>
</p>

---

## ✨ Features

- 🎯 **3-stage, 57-rep program**: Warm-up, alternating cadence, and endurance stages; run all stages together or jump to any stage mid-session.
- 🌌 **High-DPI Canvas rhythm highway**: Horizon fade, rounded mint tap capsules, tapered amber hold ribbons with center spine, hit-dock ripples, burst sparkles, and tap-to-pulse manual feedback.
- 🫁 **Dual breathing guides**: Synchronized layered SVG arch and concentric breathing iris keep pacing smooth and discourage breath-holding.
- 🔊 **Multi-sensory cues**: Synthesized Web Audio tones (no audio asset downloads), mobile vibration via `navigator.vibrate`, and `0.75x / 1.0x / 1.25x` playback speed.
- ⚙️ **Adjustable pacing**: Scale hold duration (`0.8x / 1.0x / 1.25x`) and rest intervals (`0.85x / 1.0x / 1.25x`) with live duration estimates.
- ⌨️ **Practical controls**: `-5s / +5s` seeking, 3-2-1 countdown ring, stage transition toast, and desktop `Space` play/pause shortcut.
- 📱 **Self-contained PWA**: Single `index.html` (~66KB, zero external fonts or scripts) with `manifest.json` and inline SVG icons.
- 🔒 **Local-first privacy**: Preferences and 7-day history live strictly in `localStorage` — no trackers, no accounts, no backend database.

---

## 📋 Training Plan

| Stage | Label | Reps | Cadence Pattern | Est. Duration (1.0x) |
| :--- | :--- | :---: | :--- | :---: |
| 01 | `轻快唤醒` (Warm-up) | 10 | Steady short pulses (`0.75s` on / `1.05s` rest) | ~18s |
| 02 | `交替律动` (Cadence) | 21 | 7 sets × (`0.65s` short × 2 + `1.6s` hold) | ~43s |
| 03 | `稳态耐力` (Endurance) | 26 | 2 short + 1 hold, ramping late holds from `1.7s` to `2.2s` | ~58s |

**Why this cadence?**  
Short opening pulses build awareness of both engagement and full release; alternating short/long intervals train control and recruitment speed; progressive holds paired with deliberate rest windows build endurance while reducing fatigue or breath-holding.

---

## 🚀 Deploy

### One-Click (Cloudflare Workers)

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cowcatt-sudo/coreflow-rhythm)

### Option 1: Wrangler CLI

```bash
npm install
npx wrangler login
npx wrangler deploy
```

Use `npm run dev` locally to test the Worker headers and `/health` endpoint.

### Option 2: GitHub Actions Auto-Deploy

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) is already included in the repository. After forking, add the two secrets below under **Settings → Secrets and variables → Actions**, and pushes to `main` will deploy automatically via `cloudflare/wrangler-action@v3`:

| Secret | Where to find it |
| :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare Dashboard → My Profile → API Tokens → create using the **Edit Cloudflare Workers** template |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare Dashboard → **Account ID** in the right sidebar |

> Until these secrets are configured, the workflow run will fail without affecting normal use of the repository.

### Option 3: Open Locally

No build step or server required — open `public/index.html` directly in any modern browser.

---

## 🧩 Implementation Details

- **Canvas perspective track**: Maps beat timestamps onto a tapered 3D perspective lane with `devicePixelRatio` scaling, gradient hold beams, center spine highlight, hit-dock progress bar, ripples, and damped spark particles.
- **Web Audio synthesizer**: Generates gentle cues using `AudioContext`, `OscillatorNode`, and exponential `GainNode` envelopes unlocked on first user interaction — zero MP3/WAV requests.
- **Worker static serving & caching**: `src/index.js` serves `./public` via `env.ASSETS.fetch()` with `Cache-Control: no-cache` for HTML, `public, max-age=86400` for other assets, strict privacy headers, and a `/health` JSON endpoint.

### `localStorage` Schema

| Key | Example | Purpose |
| :--- | :--- | :--- |
| `coreflow_prefs_v1` | `{"soundOn":true,"vibeOn":true,"holdScale":1,"restScale":1}` | Audio, vibration, hold scale, and rest scale |
| `coreflow_history_v1` | `{"2026-12-21":57,"2026-12-20":57}` | Daily rep totals keyed by `YYYY-MM-DD` for the 7-day bar |

### Architecture

```mermaid
flowchart LR
  User["Browser / Installed PWA"] -->|HTTPS| CF["Cloudflare Workers (src/index.js)"]
  CF -->|"/health"| Health["JSON status"]
  CF -->|"Static assets + security headers"| Assets["ASSETS Binding (./public)"]
  Assets --> HTML["index.html (Canvas + Web Audio + SVG)"]
  HTML <-->|Read / Write| Store["Browser localStorage"]
```

---

## 🔐 Privacy

- Zero third-party analytics, ads, trackers, or external font/CDN requests.
- Ships `Referrer-Policy: no-referrer` and `Permissions-Policy: camera=(), microphone=(), geolocation=()` by default.
- Clearing your browser site data removes all stored history and preferences immediately.

## 🩺 Disclaimer

This project is a simple rhythm guide for everyday wellness and **is not medical advice**. Breathe naturally and avoid tension in the glutes or thighs. Stop immediately and consult a qualified clinician if you experience pain, discomfort, or have post-partum or post-surgical considerations.

## 🗺️ Roadmap

- [ ] **Built-in i18n**: Runtime Chinese / English language toggle following browser locale.
- [ ] **Custom plan import/export**: Define and share custom stage sequences as JSON.
- [ ] **Watch / wearable haptics**: Explore discreet wrist-based beat reminders.
- [ ] **Dark / light theme toggle**: Add a soft daylight palette for bright workspaces.
- [ ] **Offline Service Worker caching**: Full offline PWA startup without network access.

---

## 🤝 Contributing

Issues and pull requests are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## 📄 License

Licensed under the [MIT License](LICENSE).

## 🙏 Acknowledgements

Inspired by minimal rhythm-game feedback and privacy-first web utilities across the open-source community.
