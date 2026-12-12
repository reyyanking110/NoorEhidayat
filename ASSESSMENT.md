# Technical assessment

## Current architecture
React 19 and TypeScript run in Vite, with Tailwind and a Workbox-generated PWA. App state and navigation live in `src/App.tsx`; feature views are in `src/components`, content in `src/data`, prayer calculations and local persistence in `src/utils`. Preferences, bookmarks, alarms and tasbeeh counts use localStorage; Quran datasets and imported audio use IndexedDB. Quran JSON and three chime files are bundled in `public`. The owner page and its photograph remain unchanged.

## Findings and limitations
- The counter already persisted separately per preset, but its tested bead geometry was not rendered and no undo or feedback controls existed. The new visual strand uses 33 beads and reverses direction at each end; it is not a continuously forward-moving physical simulation. Reset asks for confirmation. Sound and vibration depend on browser/device support.
- Prayer alarms run on a page timer, not a background service. A service worker cannot schedule these alarms as implemented, and the repository has no Android project or native notification plugin. Browser suspension, autoplay restrictions, timezone/location changes and device power management can prevent delivery. Do not rely on these reminders for prayer times.
- The configured tones are chimes, not a verified Najaf azaan. Custom audio can be imported, but its provenance is the user's responsibility. Native background scheduling, reboot handling, exact-alarm permissions, audio channels and device testing remain to be implemented.
- Dua/Ziyarat and Amaal records include source labels, translations and some external audio links. Those labels, text completeness, translations, audio identity, accessibility and licensing have not been independently audited; no new material should be presented as verified until checked against primary sources and rights cleared. Some records explicitly contain excerpts. Quran dataset provenance also requires an independent audit.
- Fonts are requested remotely; offline typography depends on cached fonts or system fallbacks. Arabic/Urdu layout and mobile responsiveness still need real-browser/device visual QA.
- The initial TypeScript check failed on Amaal category indexing; this has been corrected. Standard npm installation initially failed due to a Vite/esbuild peer conflict; the esbuild version was updated. The build warns about a large JavaScript chunk. npm reports four moderate vulnerabilities; assess dependencies before deployment.

## Verification performed
The existing utility suite passed before changes. After changes, `npm run lint`, `npm test` (13 tests), and `npm run build` passed. A Vite server responded locally. These checks do not constitute interactive UI, real-device, religious-content, audio-source or background-alarm verification.
