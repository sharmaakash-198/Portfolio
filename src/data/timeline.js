// The journey, newest first. `sort` is year-month; `when` is what visitors see.
// To add something, add an entry in date order.
const GH = 'https://github.com/sharmaakash-198'
const img = (file, alt) => ({ src: `/projects/${file}`, alt })

export const timeline = [
  {
    sort: '9999', when: 'Jun 2026 to now', kind: 'work',
    title: 'Software Engineer Intern, Arrise Solutions',
    stack: 'Java 21, Spring Boot, GraphQL, PostgreSQL, Redis, Docker',
    text: 'Building enterprise backend services, including role-based access control and single sign-on. Outside work, building around microcontrollers, semiconductors and AI.',
  },
  {
    sort: '2026-08', when: 'Aug 2026', kind: 'software',
    title: 'PHANTOM, a developer automation agent',
    stack: 'Node.js, Express, LLM APIs, multi-agent, SSE',
    text: 'An AI agent that reads and edits code, runs commands and uses Git, with specialised roles for design, coding, testing and review, and memory that lasts between sessions.',
    links: [{ label: 'Code', href: `${GH}/Phantom-AI-Coding-Harness` }],
  },
  {
    sort: '2026-06', when: 'Jun 2026', kind: 'software',
    title: 'Career Compass',
    stack: 'Spring Boot, React, PostgreSQL, Redis',
    text: 'Compares your skills with a target role and plans a month-by-month roadmap. The hosted page is the front end only.',
    images: [img('career.png', 'Career Compass home page')],
    links: [
      { label: 'Front-end preview', href: 'https://career-compass-rzxl.vercel.app/' },
      { label: 'Code', href: `${GH}/Career-Compass` },
    ],
  },
  {
    sort: '2026-03', when: 'Mar 2026', kind: 'hardware',
    title: 'UART controller',
    stack: 'Verilog, Icarus Verilog, GTKWave',
    text: 'Baud generator, transmitter and receiver as separate modules, verified in simulation with a loopback testbench.',
    images: [img('uart-waveform.png', 'UART simulation waveform'), img('uart-block.png', 'UART block diagram')],
    links: [{ label: 'Code', href: `${GH}/UART-Communication-Controller` }],
  },
  {
    sort: '2026-02', when: 'Feb 2026', kind: 'software',
    title: 'Deep Packet Analyzer',
    stack: 'C++17, multithreading',
    text: 'Reads PCAP files, identifies traffic by application and applies blocking rules.',
    links: [
      { label: 'Code', href: `${GH}/DataPacket-Analyzer` },
      { label: 'Also: cache memory simulator', href: `${GH}/Cache-Memory-Simulator` },
    ],
  },
  {
    sort: '2025-08c', when: 'Aug 2025', kind: 'hardware',
    title: 'Stepper motor control with an 8051',
    stack: 'AT89C51, Embedded C, Keil, Proteus',
    text: 'Turns a motor both ways through a ULN2003 driver. Simulated in Proteus, with a PCB laid out for it.',
    images: [img('stepper-schematic.png', 'Stepper controller schematic'), img('stepper-3d.png', '3D view of the PCB')],
    links: [{ label: 'Code and design files', href: `${GH}/Stepper-Motor-Controller-8051` }],
  },
  {
    sort: '2025-08b', when: 'Aug 2025', kind: 'hardware',
    title: '4-bit ripple carry adder',
    stack: 'Verilog, Vivado',
    text: 'RTL design and testbench, with the carry rippling from bit to bit.',
    images: [img('adder-rtl.png', 'RTL schematic of the adder'), img('adder-timing.png', 'Timing diagram of the adder')],
    links: [{ label: 'Code', href: `${GH}/4-Bit-Ripple-Carry-Adder` }],
  },
  {
    sort: '2025-08a', when: 'Aug 2025', kind: 'software',
    title: 'Real-time chat app',
    stack: 'React, Node.js, Express, MongoDB, Socket.IO, WebRTC, JWT',
    text: 'Private messaging with 1-on-1 audio and video calls, typing indicators, reactions, editing and deleting, backed by JWT sign-in and a light/dark interface.',
    images: [img('chat.png', 'Real-time chat app workspace')],
    links: [
      { label: 'Live site', href: 'https://mern-chat-app-z3y3.onrender.com/' },
      { label: 'Code', href: `${GH}/MERN-Chat-App` },
    ],
  },
  {
    sort: '2025-06', when: 'Jun 2025', kind: 'software',
    title: 'AI Finance Manager',
    stack: 'Next.js, Prisma, PostgreSQL, Gemini',
    text: 'Scan a receipt, or just say what you spent in Hindi or English.',
    images: [img('finance.png', 'AI Finance Manager home page')],
    links: [
      { label: 'Live site', href: 'https://ai-finance-manager-app.vercel.app/' },
      { label: 'Code', href: `${GH}/ai_finance_manager` },
    ],
  },
  {
    sort: '2025-05', when: 'May 2025', kind: 'software',
    title: 'Recipe Generator',
    stack: 'React, Node.js',
    text: 'A responsive web app with a modular Node.js API behind it.',
    links: [{ label: 'Code', href: `${GH}/AI-Recipe-Generator-Application` }],
  },
  {
    sort: '2024-06', when: 'Jun 2024', kind: 'work',
    title: 'Web Development Intern, Corizo Edutech',
    stack: 'Remote',
    text: 'Built responsive interfaces and connected them to REST APIs.',
  },
]
