import React from 'react';
import { ABOUT_CONTENT } from '../constants';
import { Award, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
              {ABOUT_CONTENT.title}
            </h2>
            <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600/10 border border-primary-600/30 text-primary-500">
                            <Award className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg leading-6 font-medium text-white">Certifié RNCP Niv. 7</h3>
                        <p className="mt-2 text-base text-slate-400">Expert en Informatique et Système d'Information.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-600/10 border border-indigo-600/30 text-indigo-500">
                            <Terminal className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg leading-6 font-medium text-white">Full Stack JS</h3>
                        <p className="mt-2 text-base text-slate-400">Expertise approfondie sur l'écosystème TypeScript.</p>
                    </div>
                </div>
            </div>
          </div>

          <div className="relative">
             {/* Abstract code visual */}
             <div className="relative rounded-xl bg-slate-800 border border-slate-700 shadow-2xl p-6">
                <div className="flex space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                    <div className="text-purple-400">interface <span className="text-yellow-300">ExpertProfile</span> {'{'}</div>
                    <div className="pl-4 text-slate-300">role: <span className="text-green-400">'Architecte S.I.'</span>;</div>
                    <div className="pl-4 text-slate-300">level: <span className="text-blue-400">7</span>; // RNCP</div>
                    <div className="pl-4 text-slate-300">stack: [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Next.js'</span>, <span className="text-green-400">'NestJS'</span>];</div>
                    <div className="pl-4 text-slate-300">methodology: [<span className="text-green-400">'Agile'</span>, <span className="text-green-400">'Clean Arch'</span>];</div>
                    <div className="pl-4 text-slate-300">
                        <span className="text-purple-400">solveProblem</span>(complexity: <span className="text-blue-400">High</span>): <span className="text-yellow-300">Solution</span> {'{'}
                    </div>
                    <div className="pl-8 text-slate-500">// Concevoir des systèmes robustes</div>
                    <div className="pl-8 text-purple-400">return new <span className="text-yellow-300">ScalableArchitecture</span>();</div>
                    <div className="pl-4 text-slate-300">{'}'}</div>
                    <div className="text-purple-400">{'}'}</div>
                </div>
             </div>
             {/* Decorative blob behind */}
             <div className="absolute -top-10 -right-10 w-72 h-72 bg-primary-600/30 rounded-full blur-[80px] -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;