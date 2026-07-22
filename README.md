# Prestige Cap — App Prototype

A high-fidelity prototype for **Prestige Cap**, a smart athletic skull cap worn under a football
helmet that monitors head-impact severity (G-force) in real time and alerts parents, coaches, and
trainers.

> **Impact monitoring, not diagnosis.** Prestige Cap does not diagnose concussions. It surfaces
> potentially dangerous impacts so a medical professional can evaluate the athlete. This app
> supports — but does not replace — medical evaluation.

## What's here

A self-contained, dependency-free web app (no build step, no framework):

| File | Purpose |
| --- | --- |
| `index.html` | App shell + device frame |
| `styles.css` | Design system (refined dark "Prestige" theme) |
| `app.js` | Screens, routing, data, and the live impact simulation |

### Features
- **Onboarding** with a one-time legal disclaimer and Parent / Coach role selection
- **Role-adaptive Home** — cap connection & battery, active G-force alerts, player roster with
  HIGH / MODERATE / CLEAR status
- **Live Mode** — animated G-force gauge with a simulated real-time impact feed
- **Season Stats** — count-up totals and a weekly impact chart
- **Recovery Protocol** — a detailed 6-stage graduated return-to-play plan

Impact data is **simulated** — no hardware required to run the demo.

## Run it

Serve the folder over HTTP (the app must not be opened from a raw `file://` path):

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>. Opening `index.html` directly in a real browser (Chrome/Safari)
also works.

## Team

Prestige · Sports Impact Technologies — Chase Sperling (CEO), Warren Lee (COO),
Aiden Neary (CFO), Vivaan Goenka (CTO), Eddie Hwang (CMO).

---
*Prototype — for demonstration only.*
