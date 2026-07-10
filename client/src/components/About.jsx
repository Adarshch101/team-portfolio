import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Mini Counter component that starts counting when visible
const Counter = ({ endValue, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);

  const startCounter = () => {
    if (hasRun) return;
    setHasRun(true);

    let start = 0;
    const end = parseInt(endValue);
    if (isNaN(end)) {
      setCount(endValue);
      return;
    }

    const stepTime = Math.max(Math.floor((duration * 1000) / end), 15);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, stepTime);
  };

  return (
    <motion.span
      onViewportEnter={startCounter}
      viewport={{ once: true, amount: 0.5 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
};

const About = ({ settings, teamMembers, projects }) => {
  const stats = [
    {
      label: 'Years of Experience',
      value: '8',
      suffix: '+',
    },
    {
      label: 'Completed Projects',
      value: projects?.length > 0 ? String(projects.length) : '24',
      suffix: '',
    },
    {
      label: 'Happy Clients',
      value: '18',
      suffix: '+',
    },
    {
      label: 'Core Technologies',
      value: '18',
      suffix: '',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-dark-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">About Us</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Crafting Digital Excellence as a Unified Force
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Block: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h4 className="text-2xl font-bold text-gray-800 dark:text-white">Who We Are</h4>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We are a team of three highly skilled freelance developers with complementary skill sets. By combining top-tier UI/UX designs, bulletproof Node/Express backends, secure enterprise database tuning (PL/SQL, PostgreSQL), and advanced artificial intelligence integrations, we build websites and SaaS portals that elevate businesses.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Instead of hiring expensive development agencies, our clients work directly with senior engineers. This ensures transparent communications, fast iterations, and outstanding technical performance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-800">
                <h5 className="font-bold text-brand-600 dark:text-brand-400 mb-2">Our Mission</h5>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  To engineer robust, premium, high-converting digital products that help SaaS start-ups and businesses achieve their goals.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-800">
                <h5 className="font-bold text-purple-600 dark:text-purple-400 mb-2">Our Vision</h5>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  To be the absolute gold standard for elite freelance product development, driving innovation through clean code and modern aesthetics.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Block: Stats and Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass-card p-8 rounded-2xl border border-white/20 dark:border-white/5 flex flex-col justify-center text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-black text-brand-600 dark:text-brand-400 mb-2 font-sans">
                  <Counter endValue={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm font-medium tracking-wide text-gray-500 dark:text-gray-400 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}

            {/* Micro Experience Card */}
            <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-r from-brand-600/10 to-purple-600/10 dark:from-brand-900/20 dark:to-purple-900/20 border border-brand-500/20 dark:border-brand-500/10 flex flex-col justify-center">
              <h5 className="font-bold text-gray-800 dark:text-white mb-1">Elite Engineering Standards</h5>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Every line of code we write is optimized, modular, document-backed, and ready for future team handovers. We deploy standard CI/CD pipelines, containerize architectures using Docker, and practice rigorous git workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
