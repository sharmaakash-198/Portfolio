# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (implemented in session, one fresh review at the end). Steps use checkbox syntax.

**Goal:** Rebuild the portfolio as an embedded-first "signal trace" site.

**Architecture:** Same single-page Vite app. UART framing is a pure module with tests; the analyser draws it as SVG. Project facts live in one data file that the sections render.

**Tech Stack:** React 18, Vite 5, Tailwind 3, `node --test`, EmailJS, Vercel Analytics.

**Spec:** `docs/superpowers/specs/2027-01-01-portfolio-redesign-design.md`

## Global Constraints

- Copy, colours, fonts and facts come from the spec. Hardware is "simulated" / "PCB designed", never "built".
- No college, degree, gradient banner, sparkles, skill pills, numbered cards, all-caps eyebrows or scroll fade-ins.
- Colours: paper `#F3F5F7`, ink `#14213D`, panel `#0F1B33`, trace `#7DD3FC`, amber `#F2A900`, link `#1D4ED8`.
- IBM Plex Sans; IBM Plex Mono only for signal data.
- EmailJS ids and recipient unchanged. No push without approval.

## Review Focus

- Emoji, Hindi or other non-ASCII pasted into the analyser: ignored, no broken frames.
- Empty input: an idle line, not a crash or blank panel.
- Long paste: cut at 12 characters.
- 360 px phone: only the trace panel scrolls sideways, never the page.
- Contact send fails: message kept in the form and the shown email offered.

---

### Task 1: UART framing

**Files:** Create `src/lib/uart.js`, `tests/uart.test.mjs`; modify `package.json` (`"test": "node --test tests/"`).

**Produces:** `MAX_CHARS = 12`; `sanitize(text: string): string`; `frame(code: number): number[]` (10 levels); `encode(text: string): { levels: number[], chars: {char, code, start}[] }` where `levels` has 2 idle bits before, frames back to back, 2 idle bits after, and `start` is the index of that character's start bit.

- [ ] Test: `frame(0x41)` deep equals `[0,1,0,0,0,0,0,1,0,1]`
- [ ] Test: `sanitize("héllo 👋 नम")` equals `"hllo  "`; `sanitize("abcdefghijklmnop")` equals `"abcdefghijkl"`
- [ ] Test: `encode("")` equals `{levels:[1,1,1,1], chars:[]}`; `encode("AB").chars[1].start` is `12`, `levels.length` is `24`
- [ ] Run `npm test`: fails (module missing). Implement. Run: passes. Commit.

### Task 2: Analyser and page shell

**Files:** Create `src/components/Analyser.jsx`; rewrite `Header.jsx`, `Hero.jsx`, `App.jsx`, `index.css`, `index.html`, `tailwind.config.js`; delete `src/hooks/useScrollFade.js`.

**Consumes:** `encode`, `sanitize`, `MAX_CHARS`. **Produces:** `<Analyser initial="Akash" />`; section ids `hardware`, `software`, `contact`.

- [ ] Analyser: SVG trace with bit labels (`S`, `0`–`7`, `P`), character and hex byte under each frame, `aria-label` listing them; input labelled "Type to send"; one 2 s draw on load; none under `prefers-reduced-motion`; panel `overflow-x-auto`.
- [ ] Hero headline and intro exactly as in the spec.
- [ ] `npm run build` passes. Commit.

### Task 3: Projects, about, contact

**Files:** Create `src/data/projects.js`, `src/components/{Hardware,Software,OtherWork}.jsx`, `public/projects/*`; rewrite `About.jsx`, `Contact.jsx`, `Footer.jsx`; delete `Projects.jsx`.

**Produces:** `hardware`, `software`: `{title, stack, points: string[], images: {src, alt}[], links: {label, href}[]}[]`; `other`: `{title, note, href}[]`; `building`: `{title, note}[]` (empty).

- [ ] Download the UART waveform and block diagram and the stepper 3D view and schematic; capture the two live sites; resize to at most 1600 px wide.
- [ ] Sections render from the data file; images have `alt`, `width`, `height`, `loading="lazy"` and open full size.
- [ ] Contact: same EmailJS call; no `console.log` of form data; on failure keep the typed values and show `akash.sharma.nitkkr@gmail.com`.
- [ ] `npm run build` passes. Commit.

### Task 4: Housekeeping and checks

**Files:** Modify `.eslintrc.cjs`, `package.json`, `.gitignore`, `README.md`; untrack `dist/`.

- [ ] `npm run lint`, `npm test`, `npm run build` all pass; CI workflow runs the tests too. Remove unused `framer-motion`.
- [ ] Screenshots at 1280 px and 390 px, and with reduced motion; no horizontal page scroll at 360 px; each review-focus input tried in the browser; every link requested once.
- [ ] Fresh review of the whole branch; fix findings. Commit.
