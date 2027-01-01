# Portfolio redesign: signal trace

> **Replaced twice.** The current site is a single scrolling page: hero, about,
> a filterable timeline (newest first) that powers up on scroll, skills, contact.
> The chip draft below came before it.
>
> **Replaced.** Akash rejected the signal trace once built. From three working
> drafts he chose "Inside the chip": a full-screen die of six blocks (About,
> Hardware, Software + AI, Now, Toolbox, Say hello), each opening a panel whose
> id is in the URL. The facts and honesty rules below still apply.

"(my call)" marks a choice Akash has not explicitly made.

## Intent

Akash is a software engineer intern at Arrise Solutions, Noida, who wants to
work as a hardware + software engineer. The site should read as an embedded
engineer's portfolio that is also strong in software and AI, and must not look
like a template. Audience: recruiters and engineers hiring for such roles
(my call).

## Goals

- Within the first screen, a visitor understands he builds toward hardware.
- A few projects shown properly, with real pictures and live links.
- Works on a phone, by keyboard, and with reduced motion.

## Non-goals and anti-goals

- No blog, CMS, dark mode toggle, or new backend.
- Do not present every project as a major one.
- Never claim something runs on hardware, or shipped, when it has not.
- Do not highlight ECE at NIT Kurukshetra.
- No gradient banner, sparkles, skill-pill wall, numbered placeholder cards,
  all-caps eyebrow labels, or scroll fade-ins.

## Constraints

- Keep React 18, Vite, Tailwind 3 and the existing Vercel deployment.
- Keep Vercel Analytics and the EmailJS contact form (same service, template,
  key and recipient).
- Nothing is pushed without Akash's approval.

## Approaches

| Approach | Trade-off |
|---|---|
| A. Signal trace: a logic analyser view that encodes text as UART | Tied to his own UART project, works on phones. **Chosen by Akash.** |
| B. Datasheet: Akash presented as a chip | Readable and clever, but quieter |
| C. PCB: projects as components joined by traces | Striking, but gimmicky and poor on phones |

## Look (my call)

- Colours: paper `#F3F5F7` page, ink `#14213D` text, panel `#0F1B33` for the
  analyser, trace `#7DD3FC` on the panel, amber `#F2A900` for the bit being
  sent, link blue `#1D4ED8` on paper.
- Type: IBM Plex Sans (text and headings). IBM Plex Mono only for real signal
  data (bits, bytes, decoded characters).
- Left aligned, generous space, thin rules only where they separate content.
  Boldness goes into the analyser; everything else stays quiet.

## Page, top to bottom

```
Akash Sharma                      Hardware  Software  Contact
--------------------------------------------------------------
Software that reaches down to the hardware.            (my call)
Software engineer intern at Arrise Solutions, Noida,
building toward hardware + software engineering.

 [ analyser panel ]
 TX  ‾‾‾|_|‾‾‾|___|‾|_|‾‾
        S 0 1 2 3 4 5 6 7 P      'A' = 0x41
 Type to send: [ Akash______ ]   8N1
--------------------------------------------------------------
Hardware
  UART controller      [waveform image]      [block diagram]
  Stepper motor, 8051  [board 3D view]       [schematic]
Software and AI
  AI Finance Manager   [screenshot]   Live site, Code
  Career Compass       [screenshot]   Live site, Code
Other work             one line each, with links
About                  photo, short text, experience, certificates, tools
Contact                email, GitHub, LinkedIn, form, resume
```

## Analyser behaviour

- Real UART framing: idle high, start bit 0, eight data bits least significant
  first, stop bit 1. This matches `uart_tx.v` in his repo.
- On load it sends "Akash" once, drawing left to right in about 2 seconds, then
  stays still. Typing redraws the trace for the typed text.
- Accepts printable ASCII, up to 12 characters; others are ignored.
- On narrow screens the trace scrolls sideways inside its panel.
- Reduced motion: draw the finished trace with no animation.
- The trace is an SVG with a text alternative listing each character and byte.
- No baud rate is shown: `baud_gen.v` currently uses a fixed divider for
  simulation, so "9600 baud" would not be true of it.

## Content

Hardware, both honestly labelled:
- **UART controller (Verilog):** baud generator, transmitter, receiver,
  loopback testbench. Verified in simulation (Icarus Verilog, GTKWave).
- **Stepper motor control (AT89C51, Embedded C):** clockwise and
  counter-clockwise full-stepping through a ULN2003 driver. (The code full-steps,
  although its comments and README say half-step.) Simulated in
  Proteus; PCB designed.

Software and AI:
- **AI Finance Manager:** Next.js, Prisma, PostgreSQL, Gemini. Receipt
  scanning and a voice assistant in early access.
  <https://ai-finance-manager-app.vercel.app/>
- **Career Compass:** AI skills navigator and roadmap builder.
  <https://career-compass-rzxl.vercel.app/>; stack taken from its repo.

Other work, one line each: Deep Packet Analyzer (C++17), Cache Memory
Simulator (C++), 4-bit ripple carry adder (Verilog), real-time chat app
(live at <https://mern-chat-app-z3y3.onrender.com>).

Left out (my call): Systexa (looks like a company website), AI Recipe
Generator, data analysis projects.

About:
- Experience: "Software Engineer Intern, Arrise Solutions, Noida". No duties or
  dates unless Akash supplies them.
- Certificates (from his public LinkedIn): AWS Generative AI Practitioner,
  MongoDB RAG and vector search, Docker Foundations.
- Tools, as two short lines, hardware and software, listing only what his
  projects or resume show.
- Existing photo, with alt text "Akash Sharma". No college or degree.

Contact: location becomes Noida. Visitors see
`akash.sharma.nitkkr@gmail.com` (as on the resume), including in the form's
error message. Drop the Reddit link and the "within 24
hours" promise (my call). Stop logging form data to the console.

A "Currently building" block sits under Hardware but renders nothing until
Akash provides an entry. Projects live in one data file so adding one is a
single edit.

## Images

- UART and stepper pictures come from those repos, except `fsm.png`, whose
  receiver branch disagrees with `uart_rx.v`; screenshots are captured
  from the two live sites' public pages. All are stored in `public/projects/`,
  resized for the web, with alt text. Clicking one opens it full size.
- Board photos can replace renders when Akash has them.

## Resume

The existing PDF stays linked and does not block launch (my call). Akash
updates it himself and sends a new file.

## Housekeeping (my call)

- Fix the ESLint config so CI passes.
- Stop tracking `dist/`.
- Update the README to match.

## Checks

- Unit test for the UART framing.
- Lint and build pass.
- Screenshots at desktop and phone widths, and with reduced motion.
- Every link is opened once.

## Left to the builder

Component layout, spacing, exact copy in Akash's voice (plain, no buzzwords),
and animation technique.

## Changed during the build

Review found that the chat app's database is unreachable and Career Compass's
hosted page calls `localhost`. The chat app links to its code, and Career
Compass's link is labelled "Front-end preview" until its backend is hosted.
