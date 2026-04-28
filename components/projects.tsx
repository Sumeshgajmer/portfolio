import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Hamro Pay Digital Wallet',
    description:
      'Fintech platform for payments, bank transfers, utility payments, and ticket booking. Built scalable backend microservices and analytics pipelines.',
    tech: ['Java', 'Micronaut', 'Kafka', 'ScyllaDB', 'Apache Pinot', 'Superset', 'Mage AI'],
    link: 'https://pay.hamropatro.com',
  },
  {
    title: 'Hamro Remit',
    description:
      'Remittance system for USA & Australia to Nepal. Handles international money transfers with secure, reliable backend infrastructure.',
    tech: ['Java', 'Micronaut', 'ScyllaDB', 'Svelte'],
    link: 'https://remit.hamropatro.com',
  },
  {
    title: 'Hamro Recharge',
    description:
      'International mobile top-up system enabling users to recharge mobile numbers across multiple countries.',
    tech: ['Java', 'Micronaut', 'PostgreSQL', 'Svelte'],
    link: 'https://recharge.hamropatro.com',
  },
  {
    title: 'Analytics Service',
    description:
      'Real-time analytics platform for tracking user sessions and behavior across products. Processes millions of events with low latency.',
    tech: ['Kafka', 'Apache Pinot', 'Superset', 'Mage AI', 'Java'],
  },
  {
    title: 'Location Service',
    description:
      'IP-based location detection service providing city, country, and geographic coordinates. Used across multiple products.',
    tech: ['Java', 'Micronaut'],
  },
  {
    title: 'Lets Read Application',
    description:
      'Educational app for children supporting text, audio, and sign language. Built to make reading accessible to all.',
    tech: ['Flutter', 'Java', 'Firebase'],
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-spacing bg-gradient-to-b from-slate-50/50 to-background dark:from-slate-950/50 dark:to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">Projects</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="premium-card p-10 hover:translate-y-1 hover:shadow-2xl duration-300 group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors tracking-tight">
                  {project.title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 transition-all flex-shrink-0 transform group-hover:translate-x-1 group-hover:scale-125 duration-200"
                  >
                    <ExternalLink size={22} />
                  </a>
                )}
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 mb-7 leading-relaxed font-medium">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIdx) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-bold px-3 py-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all duration-200 hover:scale-110 hover:shadow-md"
                    style={{ transitionDelay: `${techIdx * 40}ms` }}
                  >
                    {tech}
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
