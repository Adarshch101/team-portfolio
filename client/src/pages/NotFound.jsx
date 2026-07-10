import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 px-6">
      <div className="glow-spot-1 top-10 left-10 opacity-30 pointer-events-none" />
      <div className="glow-spot-2 bottom-10 right-10 opacity-30 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md space-y-6"
      >
        <div className="mx-auto w-20 h-20 rounded-3xl bg-red-100 dark:bg-red-950/30 text-red-655 dark:text-red-400 flex items-center justify-center shadow-lg mb-6 animate-bounce-slow">
          <FaExclamationTriangle className="w-10 h-10" />
        </div>
        
        <h1 className="text-6xl font-black text-brand-600 dark:text-brand-405 leading-none">404</h1>
        <h2 className="text-2xl font-bold tracking-tight">Oops! Page Not Found</h2>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-all shadow-md hover:shadow-brand-600/20 active:scale-95"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
