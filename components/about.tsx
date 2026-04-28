export function About() {
  return (
    <section id="about" className="section-spacing bg-gradient-to-b from-background via-background to-slate-50/50 dark:to-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="premium-card p-10 hover:translate-y-1 duration-300 animate-slide-up" style={{ animationDelay: '0s' }}>
            <div className="text-6xl font-black text-blue-600 mb-4">5+</div>
            <p className="text-slate-600 dark:text-slate-400 font-bold text-lg tracking-wide">Years of Experience</p>
          </div>
          <div className="premium-card p-10 hover:translate-y-1 duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-6xl font-black text-blue-600 mb-4">7</div>
            <p className="text-slate-600 dark:text-slate-400 font-bold text-lg tracking-wide">Production Projects</p>
          </div>
          <div className="premium-card p-10 hover:translate-y-1 duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-5xl font-black text-blue-600 mb-4">Fintech</div>
            <p className="text-slate-600 dark:text-slate-400 font-bold text-lg tracking-wide">Specialization</p>
          </div>
        </div>

        <div className="premium-card p-12 md:p-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-300 mb-8 font-medium">
            Backend engineer with strong experience at Hamro Patro, working on digital wallet, remittance systems, and analytics platforms. I specialize in building scalable, production-ready systems that handle complex financial operations and real-time data processing.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
            Skilled in Java, Kafka, Micronaut, microservices architecture, ETL pipelines (Mage AI), and real-time analytics (Apache Pinot, Superset). I have successfully designed and implemented systems that process millions of transactions while maintaining data integrity and performance.
          </p>
        </div>
      </div>
    </section>
  );
}
