'use client';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('/hero-bg.jpg')`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full text-center animate-fade-in px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-32 mt-16 sm:mt-0">
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 sm:mb-8 text-white drop-shadow-2xl leading-none">
          Sumesh Gajmer
        </h1>
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white/95 mb-4 sm:mb-6 font-bold drop-shadow-xl tracking-tight">
          Senior Backend Engineer
        </p>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-12 leading-relaxed max-w-3xl mx-auto drop-shadow-lg font-medium">
          Building scalable backend systems with Java, Kafka, and Microservices
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center pt-6">
          <button
            onClick={scrollToProjects}
            className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-base sm:text-lg transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 active:translate-y-0"
          >
            View Projects
          </button>
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 border-2.5 border-white text-white rounded-xl font-bold text-base sm:text-lg hover:bg-white/15 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 active:translate-y-0"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
