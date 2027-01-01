const journey = [
  ['Now', 'Software Engineer Intern at Arrise Solutions, Noida.'],
  ['Building', 'Projects around microcontrollers and semiconductors, alongside AI software.'],
  ['Next', 'My aim is to work as a hardware + software engineer.'],
  ['2024', 'Web development intern at Corizo Edutech: responsive interfaces and REST APIs.'],
]

export default function About() {
  return (
    <>
      <div className="grid items-start gap-7 sm:grid-cols-[14rem_1fr]">
        <img src="/akash-photo.jpg" alt="Akash Sharma" width="1024" height="1536" loading="lazy" className="h-auto w-48 rounded-xl sm:w-full" />
        <div className="space-y-4 text-lg">
          <p>
            I&rsquo;m Akash. I write software, and I want to understand the machine underneath it,
            from logic gates and UART frames up to web apps that talk back.
          </p>
          <p>
            So far that means a UART controller in Verilog, an 8051 stepper motor controller (simulated, with its PCB designed),
            a finance app you can speak to, and a packet analyser in C++.
          </p>
          <p>I&rsquo;ve also solved 300+ data structure and algorithm problems and volunteered with the National Service Scheme.</p>
        </div>
      </div>
      <dl className="mt-8 divide-y divide-white/15">
        {journey.map(([when, what]) => (
          <div key={when} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
            <dt className="font-bold text-gold">{when}</dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
