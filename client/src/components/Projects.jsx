import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaArrowRight, FaCalendarAlt, FaTag, FaLaptopCode } from 'react-icons/fa';
import { getProjects } from '../services/api';
import SkeletonLoader from './SkeletonLoader';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 6 });
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Web Development', 'AI Solutions', 'Database Systems'];

  const fetchProjectsData = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 6,
        search: search.trim() || undefined,
        category: category !== 'All' ? category : undefined
      };
      
      const response = await getProjects(params);
      if (response.data.success) {
        setProjects(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when page or category changes
  useEffect(() => {
    fetchProjectsData();
  }, [page, category]);

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProjectsData();
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Our Work</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Explore Our Project Portfolio
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold border transition-all ${
                  category === cat
                    ? 'bg-brand-600 border-brand-600 text-white shadow-md'
                    : 'bg-gray-50 border-gray-200 dark:border-dark-800 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-xs order-1 md:order-2">
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
            />
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
            <button type="submit" className="hidden">Search</button>
          </form>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {loading ? (
              <SkeletonLoader count={6} type="card" />
            ) : projects.length > 0 ? (
              projects.map((project, index) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-2xl overflow-hidden border border-white/20 dark:border-white/5 shadow-md flex flex-col hover:shadow-xl transition-all duration-300"
                >
                  {/* Photo Display */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-dark-850">
                    <img
                      src={project.images?.[0] || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400'}
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase bg-brand-650/90 backdrop-blur-sm rounded">
                      {project.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                      {project.title}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologyStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologyStack.length > 4 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-brand-50 dark:bg-dark-850 text-brand-600 dark:text-brand-400">
                          +{project.technologyStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Details Redirect button */}
                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-dark-800 flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 text-xs text-gray-400 dark:text-gray-500">
                        <FaCalendarAlt className="w-3.5 h-3.5" />
                        <span>{project.duration || 'N/A'}</span>
                      </div>
                      
                      <Link
                        to={`/projects/${project._id}`}
                        className="flex items-center space-x-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-500 transition-colors"
                      >
                        <span>Case Study</span>
                        <FaArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <FaLaptopCode className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4 animate-bounce-slow" />
                <h4 className="text-lg font-bold text-gray-700 dark:text-gray-300">No Projects Found</h4>
                <p className="text-sm text-gray-400 mt-1">Try tweaking your search terms or selecting another category filter.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination Row */}
        {!loading && pagination.pages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-12">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 dark:border-dark-800 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors text-gray-700 dark:text-gray-300"
            >
              Prev
            </button>
            {Array.from({ length: pagination.pages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setPage(idx + 1)}
                className={`w-10 h-10 text-sm font-bold rounded-xl border transition-all ${
                  page === idx + 1
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'bg-white border-gray-200 dark:bg-dark-800 dark:border-dark-800 text-gray-750 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={page === pagination.pages}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 dark:border-dark-800 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors text-gray-700 dark:text-gray-300"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
