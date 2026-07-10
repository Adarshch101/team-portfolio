import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';

const Hero = ({ settings }) => {
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const specialties = [
    'MERN Stack Applications',
    'AI Integrations & Chatbots',
    'Oracle SQL & PL/SQL Optimization',
    'Premium SaaS & CRM Dashboards',
  ];

  // Typing effect logic
  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const currentSpecialty = specialties[loopNum % specialties.length];
      const isFullWord = !isDeleting && typedText === currentSpecialty;
      const isWordDeleted = isDeleting && typedText === '';

      if (isFullWord) {
        // Pause when full word is typed
        timer = setTimeout(() => setIsDeleting(true), 2000);
        return;
      }

      if (isWordDeleted) {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
        setTypingSpeed(150);
        return;
      }

      setTypedText(
        isDeleting
          ? currentSpecialty.substring(0, typedText.length - 1)
          : currentSpecialty.substring(0, typedText.length + 1)
      );
      setTypingSpeed(isDeleting ? 75 : 150);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  // Handle scrolling to contact form
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Generate lightweight floating particles
  const particles = Array.from({ length: 25 });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Animated Glows */}
      <div className="glow-spot-1 top-20 left-10 animate-pulse-slow"></div>
      <div className="glow-spot-2 bottom-10 right-10 animate-spin-slow"></div>

      {/* Floating Particles Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-brand-500/10 dark:bg-brand-400/5 backdrop-blur-3xl"
            style={{
              width: Math.random() * 40 + 10,
              height: Math.random() * 40 + 10,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * -100 - 50],
              x: [0, Math.random() * 40 - 20],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Badge */}
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand-100 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 border border-brand-200/50 dark:border-brand-900/50">
            Available for Freelance & Contract Contracts
          </span>

          {/* Team Name */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white font-sans leading-tight">
            We are{' '}
            <span className="gradient-text">
              {settings?.teamName || 'ApexDevs Studio'}
            </span>
          </h1>

          {/* Animated Specialty Text */}
          <div className="h-10 md:h-12 flex items-center justify-center">
            <h2 className="text-xl md:text-3xl font-semibold text-gray-700 dark:text-gray-200">
              We design & build{' '}
              <span className="text-brand-600 dark:text-brand-400 border-r-2 border-brand-600 dark:border-brand-400 pr-1 animate-pulse typing-cursor">
                {typedText}
              </span>
            </h2>
          </div>

          {/* Short Intro */}
          <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-300 font-normal leading-relaxed">
            {settings?.heroIntroduction ||
              'A premium collective of three senior full-stack engineers and UI/UX designers specialized in the MERN Stack, AI integrations, and cloud architectures.'}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 text-white bg-brand-600 hover:bg-brand-500 shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Hire Our Team</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleScrollTo('team')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-gray-800 dark:text-white bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700 shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              Meet The Developers
            </button>
            <a
              href={settings?.companyProfileUrl || '#'}
              download
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 text-brand-700 dark:text-brand-400 bg-brand-50 dark:bg-dark-900 border border-brand-200/50 dark:border-dark-800 hover:bg-brand-100/50 dark:hover:bg-dark-800 transition-colors duration-300"
            >
              <FaDownload className="w-3.5 h-3.5" />
              <span>Company Profile</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
        <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-gray-300 dark:border-dark-700 flex justify-center p-1 cursor-pointer"
          onClick={() => handleScrollTo('about')}
        >
          <div className="w-1 h-2 rounded-full bg-brand-500 dark:bg-brand-400" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
