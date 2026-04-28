const education = [
  {
    degree: 'Master of Computer Science',
    institution: 'Lincoln University',
    details: 'IIMS, Kathmandu • GPA: 3.94',
  },
  {
    degree: 'BSc Computer Science & IT',
    institution: 'Tribhuvan University',
    details: 'Distinction',
  },
  {
    degree: '+2 Science',
    institution: 'Secondary Education',
    details: 'Distinction',
  },
  {
    degree: 'SLC',
    institution: 'Secondary Education Certificate',
    details: 'Distinction',
  },
];

export function Education() {
  return (
    <section id="education" className="section-spacing bg-gradient-to-b from-slate-50/50 to-background dark:from-slate-950/50 dark:to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">Education</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="premium-card p-10 hover:translate-y-1 hover:shadow-xl duration-300 group animate-slide-up"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors tracking-tight">{edu.degree}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mb-2">{edu.institution}</p>
              <p className="text-slate-600 dark:text-slate-400 font-medium tracking-wide">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
