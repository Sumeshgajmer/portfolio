import { Badge } from '@/components/ui/badge';

const skillGroups = [
  {
    category: 'Backend',
    skills: ['Java', 'Spring Boot', 'Micronaut', 'Hibernate', 'JDBC'],
  },
  {
    category: 'Microservices & Architecture',
    skills: ['Microservices Architecture', 'System Design', 'API Design', 'SOLID Principles'],
  },
  {
    category: 'Data & Messaging',
    skills: ['Kafka', 'RabbitMQ', 'Apache Pinot', 'Mage AI', 'ETL Pipelines'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'ScyllaDB', 'MongoDB', 'Firestore'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Git', 'Maven', 'Gradle', 'CI/CD'],
  },
  {
    category: 'Frontend & Mobile',
    skills: ['Flutter', 'TypeScript', 'JavaScript', 'Angular', 'Svelte'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-spacing bg-gradient-to-b from-background via-background to-slate-50/50 dark:to-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">Skills & Tech Stack</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, idx) => (
            <div 
              key={group.category} 
              className={`premium-card p-10 hover:translate-y-1 duration-300 animate-slide-up stagger-delay-${idx + 1}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-7 tracking-tight group-hover:text-blue-600 transition-colors">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, skillIdx) => (
                  <Badge
                    key={skill}
                    className="bg-gradient-to-r from-blue-50 to-blue-50/30 dark:from-blue-900/30 dark:to-blue-900/10 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all duration-200 font-bold text-xs px-4 py-2 hover:scale-110 hover:shadow-lg"
                    style={{ transitionDelay: `${skillIdx * 30}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
