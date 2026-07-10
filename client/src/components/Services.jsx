import React from 'react';
import { motion } from 'framer-motion';
import * as FaIcons from 'react-icons/fa';

const Services = ({ services }) => {
  
  // Helper to dynamically render FA React Icons from string names
  const renderIcon = (iconName) => {
    const IconComponent = FaIcons[iconName] || FaIcons.FaCode;
    return <IconComponent className="w-6 h-6 text-brand-600 dark:text-brand-400" />;
  };

  const defaultServices = [
    {
      title: 'Full Stack Web Development',
      description: 'End-to-end web apps using React.js for modern interactive UIs and Node/Express for lightning-fast backends.',
      icon: 'FaCode',
      category: 'Development'
    },
    {
      title: 'Backend & API Development',
      description: 'Robust RESTful API architectures, JWT authorization setups, microservices, and secure system communication layers.',
      icon: 'FaServer',
      category: 'Development'
    },
    {
      title: 'Database & SQL Optimization',
      description: 'Database architecture designs, indexing strategies, complex Oracle PL/SQL stored procedures, and MySQL query tuning.',
      icon: 'FaDatabase',
      category: 'Database'
    },
    {
      title: 'AI Integration & Chatbots',
      description: 'Enriching platforms with OpenAI, Google Gemini, Retrieval-Augmented Generation (RAG), and tailored chatbot assistants.',
      icon: 'FaBrain',
      category: 'AI Solutions'
    },
    {
      title: 'Custom SaaS & Dashboards',
      description: 'Creating customized ERP, HRMS, CRM, and Hospital management administrative portals with live statistics and tables.',
      icon: 'FaChartBar',
      category: 'Development'
    },
    {
      title: 'Consultation & Code Review',
      description: 'Evaluating codebase quality, refactoring recommendations, dockerization setups, and system scaling architectures.',
      icon: 'FaLaptopCode',
      category: 'Consulting'
    }
  ];

  const list = services && services.length > 0 ? services : defaultServices;

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Tailored Digital Solutions We Deliver
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((service, index) => (
            <motion.div
              key={service._id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl border border-white/20 dark:border-white/5 shadow-md flex flex-col hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              {/* Colored spot on hover */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-brand-600/5 group-hover:bg-brand-600/10 transition-colors duration-300 pointer-events-none" />

              {/* Icon Tray */}
              <div className="p-3.5 rounded-xl bg-brand-50 dark:bg-dark-800 w-fit mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {renderIcon(service.icon)}
                </div>
              </div>

              {/* Title & Description */}
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {service.title}
              </h4>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {service.description}
              </p>

              {/* Action Indicator */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-dark-800 flex justify-between items-center text-xs font-semibold text-gray-400 dark:text-gray-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                <span>{service.category || 'Freelance Solution'}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
