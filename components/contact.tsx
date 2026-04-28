'use client';

import { Mail, Phone, Linkedin } from 'lucide-react';

export function Contact() {
  const handleEmailClick = () => {
    window.location.href = 'mailto:sumeshgajmer99@gmail.com';
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+977-9843077759';
  };

  return (
    <section id="contact" className="section-spacing bg-gradient-to-b from-background via-background to-slate-50/50 dark:to-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="premium-card bg-gradient-to-r from-blue-50/80 to-blue-50/40 dark:from-blue-900/25 dark:to-blue-900/10 p-12 md:p-16 mb-16 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 text-center leading-relaxed font-medium">
            I&apos;m always open to interesting projects and opportunities. Whether you want to discuss a potential collaboration, ask technical questions, or just say hello—feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <button
            onClick={handleEmailClick}
            className="flex items-center justify-start gap-5 p-10 premium-card hover:translate-y-1 hover:shadow-xl duration-300 group animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-900/20 rounded-xl flex items-center justify-center group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300">
              <Mail size={28} />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-black tracking-widest">Email</p>
              <p className="font-bold text-slate-900 dark:text-white text-lg mt-1">sumeshgajmer99@gmail.com</p>
            </div>
          </button>

          <button
            onClick={handlePhoneClick}
            className="flex items-center justify-start gap-5 p-10 premium-card hover:translate-y-1 hover:shadow-xl duration-300 group animate-slide-up"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-900/20 rounded-xl flex items-center justify-center group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300">
              <Phone size={28} />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-black tracking-widest">Phone</p>
              <p className="font-bold text-slate-900 dark:text-white text-lg mt-1">+977-9843077759</p>
            </div>
          </button>
        </div>

        <div className="flex justify-center gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <a
            href="https://www.linkedin.com/in/sumesh-gajmer-3713191a8/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-16 h-16 premium-card hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-all duration-300 group hover:shadow-lg hover:translate-y-1 animate-pulse-ring"
          >
            <Linkedin size={28} className="group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
