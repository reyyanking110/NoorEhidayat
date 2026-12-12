<div align="center">
  <img src="docs/readme/noor-hero.gif" alt="Noor-e-Hidayat — a Shia Islamic companion for faith, reflection and daily devotion, with an emerald-green misbaha and tassel in gentle perspective motion" width="100%">
</div>

<br>

<div align="center">
  <strong>A quiet companion for the rhythms of worship.</strong>
  <br>
  Quran · Prayer times · Duas · Ziyarat · Tasbeeh · Amaal
  <br><br>
  <img src="https://img.shields.io/badge/React-19-17483e?style=flat-square&amp;labelColor=17231f" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-7-17483e?style=flat-square&amp;labelColor=17231f" alt="TypeScript 7">
  <img src="https://img.shields.io/badge/Vite-8-17483e?style=flat-square&amp;labelColor=17231f" alt="Vite 8">
  <img src="https://img.shields.io/badge/Platform-Web%20%26%20PWA-17483e?style=flat-square&amp;labelColor=17231f" alt="Web and progressive web app">
</div>

<br>

Noor-e-Hidayat is a Shia Ithna Ashari Islamic companion bringing everyday devotional resources together in one considered space. Built around Fiqh-e-Jafariya prayer calculations, it combines reading, remembrance and personal organisation with English, Urdu and Arabic interface options.

> **A note on trust:** Religious text, translations, source references and linked recitations in the current collection have not yet been independently audited. Please consult trusted sources and scholars where accuracy or religious guidance is required.

---

## The experience

| | |
| :--- | :--- |
| **Read & reflect** | Explore the Quran, Duas and Ziyarat with reading preferences and saved bookmarks. |
| **Remember** | Keep a personal Tasbeeh count and revisit Amaal for different occasions. |
| **Plan your day** | View calculated prayer times, a countdown and the Hijri calendar. |
| **Make it yours** | Choose language and theme, adjust reading settings and keep your place locally. |

### Tasbeeh

A circular digital misbaha with 33, 34, 99 or 100 individual beads, devotional presets and progress by stage. Each count advances one bead into the gap; the selected strand and counts are saved locally. Undo, reset confirmation, pause, strand rounds and optional sound and vibration are included where supported.

### Quran

Read the bundled Arabic Quran with English and Urdu translations, search, bookmark verses and return to the last-read position. The reader includes reciter selection and audio playback; streamed audio requires connectivity.

### Duas & Ziyarat

Browse and search separate collections, save favourites and read Arabic alongside available transliteration and translations. Some entries have linked audio and some are marked as excerpts. Text, translations, audio identity and rights still require independent review.

### Amaal

Browse devotional practices by occasion, including daily, Friday, Ramadan and Muharram categories. Individual items include instructions, references and a locally saved completion checklist.

### Prayer times

View calculated Fiqh-e-Jafariya prayer times and the next-prayer countdown, with configurable location and calculation settings. Alarm preferences include chimes, notification controls and locally imported audio.

**Important:** Reminders currently depend on the running web page. Browsers may suspend the page or block audio; background Android scheduling is not implemented. The included chimes are not a verified Najaf azaan. Do not rely on these reminders as an alarm service.

---

## Screenshots & preview

No application screenshots are currently included in the repository. Run the project locally to explore the existing interface; the artwork above is a README brand visual, not an application screenshot.

<div align="center">
  <img src="public/pwa-192x192.png" width="88" alt="Noor-e-Hidayat application icon">
  <br>
  <sub>The existing Noor-e-Hidayat app icon</sub>
</div>

---

## Built with

| Layer | Technology |
| :--- | :--- |
| Interface | React 19, TypeScript, Tailwind CSS 4, Lucide icons |
| Development | Vite 8 |
| Offline experience | Vite PWA / Workbox, browser cache |
| Local data | localStorage and IndexedDB |
| Motion | Motion for React |

## Getting started

**Prerequisite:** Node.js 20.19+ or 22.12+ (as required by Vite 8), with npm.

```bash
git clone https://github.com/reyyanking110/NoorEhidayat.git
cd NoorEhidayat
npm install
npm run dev
```

Open the local address printed by Vite (by default, `http://localhost:3000`). The current client does not require a Gemini API key to start.

```bash
npm run lint     # TypeScript check
npm test         # utility tests
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Project structure

```text
src/
├── components/   Feature screens and shared interface components
├── data/         Dua, Amaal, Tasbeeh and other application content
├── hooks/        PWA installation hook
├── services/     Alarm audio and notification helpers
├── types/        Shared TypeScript types
└── utils/        Prayer calculations, storage, translations and tests
public/
├── audio/        Bundled reminder chimes
├── data/         Quran datasets
└── assets/       Existing application assets
docs/readme/      README artwork
```

## Development status

| Area | Status |
| :--- | :--- |
| Web application | **Implemented** — React application with a PWA configuration and local persistence. |
| Tasbeeh | **Implemented** — selectable circular bead strand, counter and feedback controls; real-device haptic and audio behaviour depends on platform support. |
| Quran, Duas, Ziyarat & Amaal | **Available, audit pending** — content and source/audio provenance need independent verification. |
| Prayer reminders | **Foreground only** — page-timer based; browser restrictions can interrupt delivery. |
| Najaf azaan | **Pending** — no source-verified recording is bundled. |
| Android background alarms | **Not implemented** — Capacitor configuration exists for future packaging; no Android APK is provided. |
| Quality assurance | **In progress** — automated utility checks exist; interactive, typography and real-device testing remain necessary. |

For a fuller technical assessment, see [ASSESSMENT.md](ASSESSMENT.md).

---

## Founder & creator

**REYYAN ABBAS — Founder & Creator**<br>
Graphic & Web Designer

Noor-e-Hidayat is shaped by a commitment to thoughtful design and a respectful digital experience for the Shia Ithna Ashari community.

<br>

<div align="center">
  <sub>Made with intention · In remembrance and reflection</sub>
  <br><br>
  <strong>نورِ ہدایت</strong>
</div>
