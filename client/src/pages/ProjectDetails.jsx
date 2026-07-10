import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCalendarAlt, FaUser, FaCheck, FaBuilding } from 'react-icons/fa';
import { getProject } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const response = await getProject(id);
        if (response.data.success) {
          setProject(response.data.data);
          if (response.data.data.images?.length > 0) {
            setActiveImage(response.data.data.images[0]);
          }
        }
      } catch (error) {
        console.error('Failed to load project details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjectDetails();
  }, [id]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-900 transition-colors">
        <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300">Project Not Found</h3>
        <Link to="/" className="mt-4 px-6 py-2.5 bg-brand-655 text-white rounded-xl text-sm font-semibold">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-28">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/#projects"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <div className="mb-10 space-y-2">
          <span className="px-3 py-1 rounded text-xs font-bold bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-400 border border-brand-200/50 dark:border-brand-900/30 uppercase tracking-widest">
            {project.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {project.title}
          </h1>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Block: Image Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card aspect-[16/10] rounded-3xl overflow-hidden border border-white/20 dark:border-white/5 shadow-lg relative bg-gray-100 dark:bg-dark-850"
            >
              <img
                src={activeImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Gallery Thumbnail Row */}
            {project.images && project.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto py-2">
                {project.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === img ? 'border-brand-600 scale-95 shadow-md' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Block: Core Details & Metadata (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-card p-8 rounded-3xl border border-white/20 dark:border-white/5 shadow-md space-y-6"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Project Case Details</h3>

              {/* Table details */}
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-dark-800">
                  <span className="flex items-center space-x-2 text-gray-400">
                    <FaBuilding className="w-4 h-4" />
                    <span>Client</span>
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{project.clientName || 'Confidential'}</span>
                </div>

                <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-dark-800">
                  <span className="flex items-center space-x-2 text-gray-400">
                    <FaCalendarAlt className="w-4 h-4" />
                    <span>Duration</span>
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{project.duration || 'N/A'}</span>
                </div>

                <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-dark-800">
                  <span className="flex items-center space-x-2 text-gray-400">
                    <FaUser className="w-4 h-4" />
                    <span>Our Role</span>
                  </span>
                  <span className="font-semibold text-right text-gray-850 dark:text-gray-200 max-w-[200px] line-clamp-1" title={project.role}>
                    {project.role || 'Full-Stack Engineering'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-dark-800">
                  <span className="text-gray-400">Status</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    project.status === 'Completed'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50'
                      : 'bg-amber-100 dark:bg-amber-950 text-amber-705 dark:text-amber-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Stack tags */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Tech Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologyStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-bold rounded bg-gray-105 dark:bg-dark-800 text-gray-600 dark:text-gray-450 border border-gray-200/50 dark:border-dark-750"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link Buttons */}
              <div className="flex items-center gap-4 pt-4">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-gray-900 dark:bg-dark-800 hover:bg-gray-800 dark:hover:bg-dark-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md shadow-brand-600/10 active:scale-95"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    <span>Live Showcase</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Narrative & Key Features Checklists */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 pt-12 border-t border-gray-200 dark:border-dark-800">
          {/* Story Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Project Case Study</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features Column */}
          {project.features && project.features.length > 0 && (
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Key Features</h3>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm text-gray-600 dark:text-gray-300 leading-normal">
                    <span className="p-1 rounded bg-brand-50 dark:bg-dark-800 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0">
                      <FaCheck className="w-3 h-3" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetails;
