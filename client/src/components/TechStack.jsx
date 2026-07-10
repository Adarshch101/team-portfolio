import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaJava, FaPython, FaGitAlt, FaGithub, FaDocker, FaDatabase, FaJs, FaBrain } from 'react-icons/fa';
import { SiExpress, SiMongodb, SiPostman, SiTailwindcss, SiMysql } from 'react-icons/si';

const SiOpenai = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.74 11.23a4.7 4.7 0 0 0-.25-2.28 4.73 4.73 0 0 0-1.84-2.23 4.67 4.67 0 0 0-2.88-.63 4.68 4.68 0 0 0-2.06.84 4.7 4.7 0 0 0-3.23.01 4.7 4.7 0 0 0-2.07-.84 4.69 4.69 0 0 0-2.89.62A4.74 4.74 0 0 0 4.7 9a4.71 4.71 0 0 0-.24 2.27 4.7 4.7 0 0 0 .25 2.28 4.73 4.73 0 0 0 1.84 2.23 4.68 4.68 0 0 0 4.95.22 4.7 4.7 0 0 0 3.23-.01 4.7 4.7 0 0 0 2.07.84 4.69 4.69 0 0 0 2.89-.62 4.74 4.74 0 0 0 1.83-2.23 4.71 4.71 0 0 0 .22-2.29zm-9.74 6.77a2.91 2.91 0 0 1-1.32-.32l3.41-1.97a.5.5 0 0 0 .25-.43v-4.88l1.49.86a.04.04 0 0 1 .02.03v3.91a2.93 2.93 0 0 1-3.85 2.8zm-5.75-2.91a2.91 2.91 0 0 1-.22-1.34l3.41 1.97a.5.5 0 0 0 .5 0l4.23-2.44v1.72a.04.04 0 0 1-.02.03l-3.39 1.96a2.93 2.93 0 0 1-4.51-1.9zm-.99-5.76a2.91 2.91 0 0 1 1.1-.8l1.72 1a.5.5 0 0 0 .25.43l4.22 2.44-1.49.86a.04.04 0 0 1-.03 0l-3.39-1.96a2.93 2.93 0 0 1-2.38-4.01zm9.48-1.57l-1.49-.86a.04.04 0 0 1-.02-.03V4.96a2.93 2.93 0 0 1 3.85-2.8 2.91 2.91 0 0 1 1.32.32l-3.41 1.97a.5.5 0 0 0-.25.43zm3.26 4.42l-4.22 2.44v-1.72a.04.04 0 0 1 .02-.03l3.39-1.96a2.93 2.93 0 0 1 4.51 1.9 2.91 2.91 0 0 1 .22 1.34l-3.41-1.97a.5.5 0 0 0-.5 0zm-1.54 3.73l-4.22-2.44 1.49-.86a.04.04 0 0 1 .03 0l3.39 1.96a2.93 2.93 0 0 1 2.38 4.01 2.91 2.91 0 0 1-1.1.8l-1.72-1a.5.5 0 0 0-.25-.43zm-4.46-1.55l-2.44-1.41 2.44-1.41 2.44 1.41v2.82z" />
  </svg>
);

const TechStack = () => {
  const techs = [
    { name: 'React.js', icon: FaReact, color: 'text-cyan-400', category: 'Frontend' },
    { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500', category: 'Backend' },
    { name: 'Express.js', icon: SiExpress, color: 'text-gray-400', category: 'Backend' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-emerald-500', category: 'Database' },
    { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400', category: 'Frontend' },
    { name: 'Java', icon: FaJava, color: 'text-red-500', category: 'Backend' },
    { name: 'Python', icon: FaPython, color: 'text-blue-400', category: 'Backend' },
    { name: 'Oracle DB', icon: FaDatabase, color: 'text-red-600', category: 'Database' },
    { name: 'MySQL', icon: SiMysql, color: 'text-cyan-600', category: 'Database' },
    { name: 'SQL & PL/SQL', icon: FaDatabase, color: 'text-purple-500', category: 'Database' },
    { name: 'Git', icon: FaGitAlt, color: 'text-orange-500', category: 'Version Control' },
    { name: 'GitHub', icon: FaGithub, color: 'text-gray-800 dark:text-white', category: 'Version Control' },
    { name: 'Docker', icon: FaDocker, color: 'text-blue-500', category: 'Others' },
    { name: 'Postman', icon: SiPostman, color: 'text-orange-600', category: 'Others' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500', category: 'Frontend' },
    { name: 'OpenAI API', icon: SiOpenai, color: 'text-green-600', category: 'AI Integration' },
    { name: 'Google Gemini', icon: FaBrain, color: 'text-purple-600', category: 'AI Integration' },
  ];

  return (
    <section id="techstack" className="py-24 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Our Toolkit</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Technologies We Master & Employ
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tech Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {techs.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  rotate: [0, 2, -2, 0],
                  transition: { duration: 0.3 }
                }}
                className="glass-card p-6 rounded-2xl border border-white/20 dark:border-white/5 shadow-sm text-center flex flex-col items-center justify-center hover:shadow-xl transition-all duration-300 relative group cursor-pointer"
              >
                {/* Visual Icon Grid representation */}
                <div className={`p-4 rounded-full bg-white dark:bg-dark-800 shadow-inner mb-4 transition-transform group-hover:scale-110 group-hover:shadow-brand-500/10 ${tech.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-0.5">
                  {tech.name}
                </h4>
                <p className="text-[10px] uppercase font-semibold text-gray-400 dark:text-gray-500 tracking-wider">
                  {tech.category}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
