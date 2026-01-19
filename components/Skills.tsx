import React from 'react';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Compétences Techniques
          </h2>
          <p className="mt-4 text-xl text-slate-400 max-w-3xl mx-auto">
            Une expertise technique couvrant l'ensemble du cycle de vie applicatif, de l'architecture au déploiement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS_DATA.map((category) => (
            <div 
              key={category.title} 
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-primary-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-700 text-primary-400">
                  <category.icon size={24} />
                </div>
                <h3 className="ml-4 text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 bg-slate-900 text-slate-300 text-sm font-medium rounded-full border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;