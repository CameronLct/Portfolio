import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Mail, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-8">
          Prêt à collaborer ?
        </h2>
        <p className="text-xl text-slate-400 mb-12">
          À la recherche de nouveaux défis et missions.<br/>
          Discutons de vos projets d'architecture ou de développement.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="mailto:cameron.leconte06@gmail.com" 
            className="group flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-bold text-lg transition-all shadow-lg shadow-primary-500/20 w-full sm:w-auto"
          >
            <Mail className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
            Me Contacter
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex justify-center space-x-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-primary-400 transition-colors flex flex-col items-center gap-2"
              >
                <link.icon className="h-8 w-8" />
                <span className="text-xs font-medium uppercase tracking-wider">{link.name}</span>
              </a>
            ))}
          </div>
          <p className="mt-8 text-slate-600 text-sm">
            © {new Date().getFullYear()} Portfolio Professionnel - Expert RNCP 7. Tous droits réservés.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;