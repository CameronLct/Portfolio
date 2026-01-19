import React from 'react';
import { ChevronRight, Download } from 'lucide-react';
import { HERO_CONTENT } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Gradient Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-600/20 rounded-full blur-[120px] -z-10 opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-400 text-sm font-semibold mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
          Disponible pour toutes missions
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6">
          <span className="block">{HERO_CONTENT.title}</span>
        </h1>

        <p className="mt-4 max-w-2xl text-xl text-slate-400 mb-10 leading-relaxed">
          {HERO_CONTENT.subtitle}
          <br />
          <span className="text-sm md:text-base mt-2 block opacity-80">{HERO_CONTENT.description}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25"
          >
            {HERO_CONTENT.ctaPrimary}
            <ChevronRight className="ml-2 -mr-1 h-5 w-5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 border border-slate-700 text-base font-medium rounded-lg text-slate-300 bg-slate-800 hover:bg-slate-700 transition-all hover:text-white"
          >
            {HERO_CONTENT.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;