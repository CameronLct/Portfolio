import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { Briefcase, CheckCircle2, Server } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Expériences
          </h2>
          <p className="mt-4 text-xl text-slate-400">
            Sélection de projets démontrant ma capacité à piloter des systèmes complexes.
          </p>
        </div>

        <div className="space-y-16">
          {PROJECTS_DATA.map((project, index) => (
            <div 
              key={project.id} 
              className="group relative bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden hover:border-slate-600 transition-colors"
            >
              <div className="md:flex">
                <div className="p-8 md:p-10 w-full">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div>
                      <div className="flex items-center text-primary-400 text-sm font-semibold mb-2">
                        <Briefcase className="w-4 h-4 mr-2" />
                        {project.company}
                      </div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="text-slate-400 font-medium">{project.role}</p>
                    </div>
                  </div>

                  <p className="text-slate-300 mb-6 leading-relaxed border-l-4 border-primary-600 pl-4 bg-slate-800/30 p-4 rounded-r-lg">
                    {project.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                     <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Contexte</h4>
                        <p className="text-slate-400 text-sm">{project.context}</p>
                     </div>
                     <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Réalisations Clés</h4>
                        <ul className="space-y-2">
                          {project.results.map((result, i) => (
                            <li key={i} className="flex items-start text-sm text-slate-300">
                              <CheckCircle2 className="w-4 h-4 text-primary-500 mr-2 mt-0.5 flex-shrink-0" />
                              {result}
                            </li>
                          ))}
                        </ul>
                     </div>
                  </div>

                  <div className="border-t border-slate-800 pt-6">
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center">
                      <Server className="w-4 h-4 mr-2" /> Stack Technique
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech} 
                          className="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wide rounded-md border border-slate-700 group-hover:border-slate-600 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;