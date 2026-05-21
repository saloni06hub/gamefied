## Multi-Page Navigation (Added)

The app now splits the learning flow across separate pages:

1. `create.html` – Subject & grade selection (grades redirect to chapters page).
2. `chapters.html?subject=...&grade=...` – Lists chapters for chosen subject & grade.
3. `topics.html?subject=...&grade=...&chapter=...` – Lists topics and loads the interactive topic panel system (`topics.js`).

Scripts:
- `app.js` supplies core data (CURRICULUM), global state, and subject selection UI.
- `chapters.js` parses URL params and renders chapter chips linking to topics page.
- `topics_page.js` sets global selectedSubject/Grade/Chapter and wires topic chips to `completeTopic` from `topics.js`.
- `topics.js` contains animations, games, and progress logic extracted from the monolithic file.

Deep linking: You can bookmark a chapter or topic page directly using its query parameters.

# STEM Quest (Prototype)

A gamified STEM learning platform prototype (Grades 6–12) inspired by friendly language-learning UIs and structured school curricula. This build focuses on front-end scaffolding: multilingual text, subject → grade → chapter → topic flow, gamification placeholders, responsive design, and offline-ready PWA basics.

## Features Implemented
- Dual login modal (Student / Admin) – demo only, no backend.
- Subject → Grade → Chapter → Topic interactive flow (mock curriculum data).
- Gamification scaffolding: points, streak tracking (localStorage), basic badges, leaderboard demo.
- Multilingual UI (English, Hindi, Bengali) with dynamic translations (extend easily in `app.js`).
- Mini animated canvas preview (placeholder for future game snippets).
- Accessible focus styles, keyboard navigation for subjects.
- Responsive mobile-first layout.
- Offline support via Service Worker + Web App Manifest (installable prototype).

## Next Steps (Suggested)
1. Backend (Node/Express, Django, or Firebase) for auth, progress, and analytics.
2. Real-time leaderboard + classroom grouping for teachers.
3. Rich game engine integration (Phaser.js or custom WebGL canvas modules).
4. Voice guidance (Web Speech API) + TTS per topic.
5. Better offline sync strategy (IndexedDB + background sync).
6. Regional language expansion (add keys in `I18N` map and translations).
7. Secure admin area with CRUD for curriculum.

## File Overview
- `create.html` – main application shell / homepage.
- `styles.css` – theme, layout, components.
- `app.js` – logic: i18n, flow rendering, gamification, modal, canvas preview, PWA registration.
- `manifest.webmanifest` – PWA metadata.
- `sw.js` – service worker cache & network strategy.

## Running
Open `create.html` directly in a modern browser. For full PWA (service worker) behavior, serve via local HTTP (e.g. `npx serve` or a simple Python/Node server).

## Disclaimer
Prototype only – not production hardened. Replace demo alerts and mock data with real implementations.
