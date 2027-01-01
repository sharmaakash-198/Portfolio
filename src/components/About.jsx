
const facts = [
  ['Experience', 'Software Engineer Intern, Arrise Solutions, Noida'],
  ['Hardware', 'Verilog, Embedded C, 8051, Keil, Proteus, Icarus Verilog, GTKWave, Vivado'],
  ['Software', 'C++, Java, Python, TypeScript, React, Next.js, Node.js, Spring Boot, PostgreSQL, MongoDB, Docker'],
  ['Certificates', 'AWS Generative AI Practitioner, MongoDB RAG and vector search, Docker Foundations'],
]

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="text-3xl font-semibold tracking-tight">About</h2>
      <div className="mt-8 grid items-start gap-8 sm:grid-cols-[14rem_1fr]">
        <img src="/akash-photo.jpg" alt="Akash Sharma" loading="lazy" className="w-48 rounded sm:w-full" />
        <div>
          <p className="max-w-2xl text-lg">
            I like knowing what happens underneath the code. At work I write software; alongside it I&rsquo;m
            working with microcontrollers, digital design and AI tools, aiming to be an engineer who can
            take a problem from the circuit to the screen.
          </p>
          <dl className="mt-6 divide-y divide-ink/10">
            {facts.map(([term, detail]) => (
              <div key={term} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-ink/80">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
