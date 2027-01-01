const GITHUB = 'https://github.com/sharmaakash-198'

export const hardware = [
  {
    title: 'UART controller',
    stack: 'Verilog, Icarus Verilog, GTKWave',
    points: [
      'Baud generator, transmitter and receiver, each a separate module.',
      'A loopback testbench feeds the transmitter straight into the receiver.',
      'Verified in simulation.',
    ],
    images: [
      { src: '/projects/uart-waveform.png', alt: 'Simulation waveform of the UART loopback test', width: 1045, height: 577 },
      { src: '/projects/uart-block.png', alt: 'Block diagram of the UART modules', width: 361, height: 221 },
    ],
    links: [{ label: 'Code', href: `${GITHUB}/UART-Communication-Controller` }],
  },
  {
    title: 'Stepper motor control with an 8051',
    stack: 'AT89C51, Embedded C, Keil, Proteus',
    points: [
      'Turns the motor both ways through a ULN2003 driver, using a four-step full-step sequence.',
      'Simulated in Proteus.',
      'PCB laid out for the circuit.',
    ],
    images: [
      { src: '/projects/stepper-schematic.png', alt: 'Schematic of the 8051, ULN2003 driver and stepper motor', width: 1293, height: 608 },
      { src: '/projects/stepper-3d.png', alt: '3D view of the stepper controller PCB', width: 648, height: 731 },
    ],
    links: [{ label: 'Code and design files', href: `${GITHUB}/Stepper-Motor-Controller-8051` }],
  },
]

// Add { title, note } here to show a "Currently building" block under Hardware.
export const building = []

export const software = [
  {
    title: 'AI Finance Manager',
    stack: 'Next.js, Prisma, PostgreSQL, Gemini',
    points: [
      'Photograph a receipt and the transaction is filled in.',
      'A voice and text assistant, in early access, adds and edits entries in Hindi or English.',
      'Accounts, monthly budget and recurring transactions.',
    ],
    images: [{ src: '/projects/finance.png', alt: 'AI Finance Manager home page', width: 1280, height: 800 }],
    links: [
      { label: 'Live site', href: 'https://ai-finance-manager-app.vercel.app/' },
      { label: 'Code', href: `${GITHUB}/ai_finance_manager` },
    ],
  },
  {
    title: 'Career Compass',
    stack: 'Spring Boot, React, PostgreSQL, Redis',
    points: [
      'Compares your skills with a target role and shows the gap.',
      'Builds a month-by-month learning roadmap.',
      'The hosted page is the front end only; signing in needs the backend, which is not hosted yet.',
    ],
    images: [{ src: '/projects/career.png', alt: 'Career Compass home page', width: 1280, height: 800 }],
    links: [
      { label: 'Front-end preview', href: 'https://career-compass-rzxl.vercel.app/' },
      { label: 'Code', href: `${GITHUB}/Career-Compass` },
    ],
  },
]

export const other = [
  {
    title: 'Deep Packet Analyzer',
    note: 'C++17. Reads PCAP files, identifies traffic by application and applies blocking rules.',
    href: `${GITHUB}/DataPacket-Analyzer`,
  },
  {
    title: 'Cache memory simulator',
    note: 'C++. Models address decoding and cache lines.',
    href: `${GITHUB}/Cache-Memory-Simulator`,
  },
  {
    title: '4-bit ripple carry adder',
    note: 'Verilog, designed and tested in Vivado.',
    href: `${GITHUB}/4-Bit-Ripple-Carry-Adder`,
  },
  {
    title: 'Real-time chat app',
    note: 'MERN with Socket.IO and JWT sign-in.',
    href: `${GITHUB}/MERN-Chat-App`,
  },
]
