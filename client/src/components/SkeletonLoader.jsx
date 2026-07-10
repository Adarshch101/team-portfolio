import React from 'react';

const SkeletonLoader = ({ count = 3, type = 'card' }) => {
  const skeletons = Array(count).fill(0);

  if (type === 'card') {
    return (
      <>
        {skeletons.map((_, idx) => (
          <div key={idx} className="glass-card rounded-2xl overflow-hidden animate-pulse border border-white/20 dark:border-white/5 p-5">
            {/* Image placeholder */}
            <div className="w-full h-48 bg-gray-200 dark:bg-dark-700 rounded-xl mb-4"></div>
            {/* Title placeholder */}
            <div className="h-6 bg-gray-200 dark:bg-dark-700 rounded w-3/4 mb-3"></div>
            {/* Description placeholder */}
            <div className="space-y-2 mb-4">
              <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-5/6"></div>
            </div>
            {/* Tech tags placeholder */}
            <div className="flex space-x-2 mt-auto">
              <div className="h-5 bg-gray-200 dark:bg-dark-700 rounded w-16"></div>
              <div className="h-5 bg-gray-200 dark:bg-dark-700 rounded w-16"></div>
              <div className="h-5 bg-gray-200 dark:bg-dark-700 rounded w-16"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {skeletons.map((_, idx) => (
          <div key={idx} className="flex items-center space-x-4 animate-pulse p-3 glass-card rounded-lg">
            <div className="w-12 h-12 bg-gray-200 dark:bg-dark-700 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/4"></div>
              <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default SkeletonLoader;
