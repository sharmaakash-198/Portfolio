const skills = [
  ['Hardware', 'hardware', ['Verilog', 'Embedded C', '8051', 'Keil', 'Proteus', 'Icarus Verilog', 'GTKWave', 'Vivado']],
  ['Software', 'software', ['C', 'C++', 'Java', 'Python', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Express', 'Socket.IO', 'WebRTC', 'Spring Boot', 'Spring Data JPA', 'GraphQL', 'REST APIs', 'HTML', 'CSS']],
  ['Data and tools', 'work', ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Memcached', 'Prisma', 'Docker', 'Linux', 'Git', 'Postman']],
  ['AI', 'software', ['LLM integration', 'Gemini API', 'Multi-agent systems', 'Tool calling', 'Prompt engineering']],
  ['Computer science', 'hardware', ['Data structures and algorithms', 'OOP', 'Operating systems', 'DBMS', 'Computer networks', 'Multithreading and concurrency', 'API design', 'OAuth2 and JWT']],
  ['Certificates', 'gold', ['AWS Generative AI Practitioner', 'MongoDB RAG and vector search', 'Docker Foundations']],
]

export function About() {
  return (
    <section id="about" className="wrap py-16">
      <h2 className="text-4xl font-bold sm:text-5xl">About me</h2>
      <div className="mt-6 grid gap-6 text-lg text-white/85 md:grid-cols-2">
        <p>
          I&rsquo;m an ECE graduate who writes software and wants to understand the machine
          underneath it, from logic gates and microcontrollers up to web apps that talk back. My aim
          is to work as a hardware + software engineer.
        </p>
        <p>
          I&rsquo;ve solved 300+ data structure and algorithm problems on LeetCode and GeeksforGeeks,
          scored 98.54 percentile in JEE Mains 2022, and volunteered with the National Service
          Scheme at NIT Kurukshetra. Right now I&rsquo;m building projects around microcontrollers,
          semiconductors and AI software.
        </p>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="wrap py-16">
      <h2 className="text-4xl font-bold sm:text-5xl">What I work with</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skills.map(([name, kind, items]) => (
          <div key={name} className={`card kind-${kind} p-6`}>
            <h3 className="tag">{name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => <li key={item} className="skill">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
