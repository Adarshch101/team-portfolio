import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="relative flex flex-col items-center">
        {/* Animated concentric pulses */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-24 h-24 rounded-full bg-brand-500/25 blur-md"
        />
        
        {/* Spinning indicator */}
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-brand-100 dark:border-dark-700"></div>
          <div className="absolute inset-0 rounded-full border-4 border-brand-600 border-t-transparent animate-spin"></div>
        </div>

        {/* Text Fade In/Out */}
        <motion.h3
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-lg font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400"
        >
          ApexDevs
        </motion.h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Initializing premium experience...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
