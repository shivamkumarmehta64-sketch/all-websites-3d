# Bug Report — all-websites-3d (src/, index.html, server.js, vite.config.ts) — 2026-11-29

## Summary
- Critical: 1 open, 0 fixed
- Intermediate: 4 open, 0 fixed
- Normal: 3 open, 0 fixed

## 🔴 Critical

### BUG-001: `server.js` serves uncompiled Vite entry `index.html` instead of `dist/`
- **File:** `server.js:6` (and `server.js:64`, `package.json:9`)
- **Issue:** `PUBLIC_DIR` resolves to the repository root (`__dirname`), which now holds the Vite source entry `index.html` referencing `<script type="module" src="/src/main.tsx"></script>`. `MIME_TYPES` in `server.js:8-25` has no `.tsx`/`.ts` entry and `server.js` performs no TSX compilation.
- **Trigger:** Running `npm start` or `npm run serve` (`node server.js`) and opening `http://localhost:8080/`.
- **Impact:** The browser receives raw `src/main.tsx` as `application/octet-stream`, fails module execution, and renders a completely blank white page.
- **Suggested Fix:** Point `PUBLIC_DIR` in `server.js` to `path.resolve(__dirname, 'dist')` when `dist/` exists (or update `package.json` `"start"` to run `vite preview --port 8080` after build).
- **Status:** Open

## 🟡 Intermediate

### BUG-002: Uncleaned `setTimeout` timers and race condition in `DispatchSection`
- **File:** `src/components/DispatchSection.tsx:24-37`
- **Issue:** Both `handleSubmit` (`window.setTimeout(..., 500)`) and `handleCopyEmail` (`window.setTimeout(..., 2000)`) schedule timers without storing or clearing timer IDs on re-trigger or component unmount.
- **Trigger:** Clicking `Copy Email` twice within 2 seconds, or unmounting `DispatchSection` within 500ms/2000ms of triggering either action.
- **Impact:** The first `Copy Email` timer resets `copied` to `false` prematurely during the second feedback window, and unmounted timers attempt React state updates or mutate `window.location.href` after teardown.
- **Suggested Fix:** Store timer IDs in `useRef<number | null>`, clear any active timer before scheduling a new one, and clear both in a `useEffect` unmount cleanup.
- **Status:** Open

### BUG-003: Whitespace-only inputs pass HTML `required` validation in `DispatchSection`
- **File:** `src/components/DispatchSection.tsx:16-28`
- **Issue:** `handleSubmit` reads `sender`, `email`, and `body` directly without `.trim()` validation.
- **Trigger:** Entering `"   "` into `#disp-sender` or `#disp-body` and submitting the form.
- **Impact:** HTML5 `required` allows whitespace-only strings, so `mailto:` opens with blank dispatcher/payload fields.
- **Suggested Fix:** Trim `sender`, `email`, and `body` in `handleSubmit` and show an inline validation message if any trimmed field is empty.
- **Status:** Open

### BUG-004: `CaseStudyModal` displays stale `defaultDownloadLabel` when `releases.json` updates
- **File:** `src/components/CaseStudyModal.tsx:22-23`
- **Issue:** `downloadUrl` uses `release?.downloadUrl || project?.defaultDownloadUrl`, but `downloadLabel` hardcodes `project?.defaultDownloadLabel` instead of computing the label from `release.assetName`, `release.assetSizeBytes`, and `release.version` (unlike `FlagshipGrid.tsx:107-113`).
- **Trigger:** Updating `data/releases.json` with a newer version or asset size for `BlackBrowser`, `BlackTube`, or `Blue-Browser-Tauri`, then opening `CaseStudyModal`.
- **Impact:** The modal button links to the new release URL while displaying the old hardcoded version/size label.
- **Suggested Fix:** Extract a shared `getDownloadInfo(project, release)` helper in `src/data/projects.ts` and call it from both `FlagshipGrid` and `CaseStudyModal`.
- **Status:** Open

### BUG-005: `CaseStudyModal` omits `ZIP` / `SHA256` links, body scroll lock, and focus restoration
- **File:** `src/components/CaseStudyModal.tsx:13-20` (and `src/components/CaseStudyModal.tsx:113-147`)
- **Issue:** Opening `CaseStudyModal` leaves `document.body` scrollable underneath the overlay, does not restore focus to the triggering `Inspect` button on close, and omits `zipUrl` / `shaUrl` links that are present on `FlagshipGrid`.
- **Trigger:** Opening `Inspect` on `BlackBrowser` or `BlackTube`, scrolling with mouse/touch, or pressing `Escape` to close.
- **Impact:** Background page scrolls behind the modal, keyboard focus is lost on close, and users inspecting `BlackBrowser`/`BlackTube` cannot access `ZIP` or `SHA256SUMS.txt` from the modal.
- **Suggested Fix:** Lock `document.body.style.overflow = 'hidden'` while `project` is non-null, capture `document.activeElement` before opening to restore focus on close, and render `zipUrl`/`shaUrl` action links when present.
- **Status:** Open

## 🟢 Normal

### BUG-006: `activeNav` in `Header` desyncs from `FlagshipGrid` and `Footer` filter changes
- **File:** `src/App.tsx:26-44`
- **Issue:** `FlagshipGrid` and `Footer` call `setActiveFilter`, which updates the visible project cards without updating `activeNav` in `Header`.
- **Trigger:** Clicking `Native & Desktop (3)` in `FlagshipGrid` or `Post-Quantum UAV C2` in `Footer` while `Overview` is highlighted in `#top-nav-bar`.
- **Impact:** `Header` continues highlighting `Overview` while `#flagship` is filtered to another category.
- **Suggested Fix:** Sync `activeNav` when `onFilterChange` is called (or map `'desktop' -> 'native-software'`, `'web' -> 'systems-and-runtimes'`, `'security' -> 'ai-and-forensics'`).
- **Status:** Open

### BUG-007: `reducedMotion` in `TelemetryLab` is not reactive to live OS setting changes
- **File:** `src/components/TelemetryLab.tsx:41-44`
- **Issue:** `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is read inline during render without a `change` event listener.
- **Trigger:** Toggling the OS/browser "Reduce Motion" preference while the page is already open.
- **Impact:** `SystemsCore3D` continues or stays paused based on the initial page-load value until a full reload.
- **Suggested Fix:** Track `reducedMotion` in state via `useEffect` with `mediaQuery.addEventListener('change', ...)`.
- **Status:** Open

### BUG-008: Unbounded `uTime` accumulation in `ShaderGradientBackdrop`
- **File:** `src/components/SystemsCore3D.tsx:128-131`
- **Issue:** `matRef.current.uniforms.uTime.value += delta` increments indefinitely without wrapping.
- **Trigger:** Leaving the page open for extended periods.
- **Impact:** Large floating-point values in `sin(t)`/`cos(t)` inside `FRAGMENT_SHADER` gradually lose precision on low-precision GPUs (`mediump` / mobile WebGL).
- **Suggested Fix:** Wrap `uTime` modulo a period (e.g. `% (Math.PI * 200)` or reset cleanly) or keep `uTime` bounded.
- **Status:** Open

## ✅ Resolved
*(None yet — first audit run)*
