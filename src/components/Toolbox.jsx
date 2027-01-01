const groups = [
  ['Hardware', ['Verilog', 'Embedded C', '8051', 'Keil', 'Proteus', 'Icarus Verilog', 'GTKWave', 'Vivado']],
  ['Software', ['C++', 'Java', 'Python', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Spring Boot']],
  ['Data and tools', ['PostgreSQL', 'MongoDB', 'MySQL', 'Docker', 'Git', 'Postman']],
  ['Certificates', ['AWS Generative AI Practitioner', 'MongoDB RAG and vector search', 'Docker Foundations']],
]

export default function Toolbox() {
  return groups.map(([name, items]) => (
    <div key={name} className="mb-7">
      <h3 className="mb-3 text-xl font-bold text-gold">{name}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => <li key={item} className="rounded-full bg-white/10 px-4 py-1.5">{item}</li>)}
      </ul>
    </div>
  ))
}
