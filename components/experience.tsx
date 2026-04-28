const experience = [
  {
    title: 'Senior Software Engineer, Team Lead',
    company: 'Hamro Patro',
    period: 'Recent',
    highlights: [
      'Led team initiatives for backend architecture improvements',
      'Mentored junior engineers on system design and best practices',
      'Architected scalable microservices for fintech products',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Hamro Patro',
    period: '2022 - 2024',
    highlights: [
      'Designed and implemented real-time analytics platform using Kafka and Apache Pinot',
      'Built scalable microservices handling millions of transactions',
      'Worked with international clients (Monoova, GreenId, Bivo Cash)',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Hamro Patro',
    period: '2019 - 2022',
    highlights: [
      'Developed core backend systems for digital wallet and remittance platforms',
      'Implemented Kafka-based event streaming architecture',
      'Optimized database queries and system performance',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Hamro Patro',
    period: '2019 - 2020',
    highlights: [
      'Started backend development journey with Java and Spring Boot',
      'Built REST APIs for mobile and web applications',
      'Learned microservices architecture and distributed systems',
    ],
  },
];

const teaching = [
  { subject: 'Computer Graphics', institution: 'University' },
  { subject: 'Java Programming', institution: 'University' },
  { subject: 'Compiler Design', institution: 'University' },
];

export function Experience() {
  return (
    <section id="experience" className="section-spacing bg-gradient-to-b from-slate-50/50 to-background dark:from-slate-950/50 dark:to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">Experience</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="space-y-8 mb-20">
          {experience.map((exp, idx) => (
            <div key={idx} className="premium-card border-l-4 border-l-blue-600 border-l-0 p-10 hover:translate-y-1 hover:shadow-xl duration-300 animate-slide-up" style={{ animationDelay: `${idx * 0.15}s` }}>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">{exp.title}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mb-2">{exp.company}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold mb-7 tracking-wide">{exp.period}</p>
              <ul className="space-y-4">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="text-slate-700 dark:text-slate-300 flex items-start gap-4 font-medium">
                    <span className="text-blue-600 font-black text-xl mt-0.5 flex-shrink-0">→</span>
                    <span className="text-base">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="premium-card p-12 md:p-16 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">Teaching Experience</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {teaching.map((course, idx) => (
              <div key={idx} className="bg-gradient-to-br from-blue-50/80 to-blue-50/40 dark:from-blue-900/30 dark:to-blue-900/15 p-8 rounded-xl border border-blue-200/60 dark:border-blue-800/40 hover:shadow-lg transition-all duration-300 animate-scale-in" style={{ animationDelay: `${0.5 + idx * 0.1}s` }}>
                <p className="font-black text-slate-900 dark:text-white mb-2 text-lg">{course.subject}</p>
                <p className="text-slate-600 dark:text-slate-400 font-medium">{course.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
