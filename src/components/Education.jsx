const education = [
  {
    school: 'National Institute of Technology, Kurukshetra',
    course: 'B.Tech, Electronics and Communication Engineering',
    years: '2022 – 2026',
    score: 'CGPA 8.28 / 10',
  },
  {
    school: 'VidyaSagar School, Indore',
    course: 'Senior Secondary (Class 12)',
    years: '2019 – 2021',
    score: '92.6%',
  },
  {
    school: 'Pioneer Montessori School, Barabanki',
    course: 'Secondary (Class 10)',
    years: '2017 – 2019',
    score: '90.3%',
  },
]

export default function Education() {
  return (
    <section id="education" className="wrap py-16">
      <h2 className="text-4xl font-bold sm:text-5xl">Education</h2>
      <ol className="mt-8 grid gap-4">
        {education.map(({ school, course, years, score }) => (
          <li key={school} className="card kind-gold grid gap-2 p-6 sm:grid-cols-[1fr_auto] sm:gap-6">
            <div>
              <h3 className="text-xl font-bold">{school}</h3>
              <p className="mt-1 text-white/85">{course}</p>
            </div>
            <div className="sm:text-right">
              <p className="tag">{years}</p>
              <p className="mt-1 text-white/85">{score}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
