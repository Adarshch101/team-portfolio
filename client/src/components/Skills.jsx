import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, Tab, Box } from '@mui/material';

// Individual animated progress bar component
const SkillBar = ({ name, percentage, level }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200">
        <span>{name}</span>
        <span className="text-brand-600 dark:text-brand-400 font-bold">{percentage}%</span>
      </div>
      <div className="w-full h-2.5 bg-gray-200 dark:bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-brand-600 to-purple-650 dark:from-brand-500 dark:to-purple-500 rounded-full"
        />
      </div>
      <div className="text-[10px] text-gray-400 dark:text-gray-500 text-right">
        {level}
      </div>
    </div>
  );
};

const Skills = ({ skills }) => {
  // Fallback default skills list grouped by category
  const defaultSkills = [
    { name: 'React.js', category: 'Frontend', percentage: 95, level: 'Expert' },
    { name: 'JavaScript (ES6+)', category: 'Frontend', percentage: 92, level: 'Expert' },
    { name: 'Tailwind CSS', category: 'Frontend', percentage: 98, level: 'Expert' },
    { name: 'Node.js', category: 'Backend', percentage: 92, level: 'Expert' },
    { name: 'Express.js', category: 'Backend', percentage: 95, level: 'Expert' },
    { name: 'Python', category: 'Backend', percentage: 85, level: 'Advanced' },
    { name: 'MongoDB', category: 'Database', percentage: 90, level: 'Expert' },
    { name: 'Oracle SQL & PL/SQL', category: 'Database', percentage: 88, level: 'Advanced' },
    { name: 'Git', category: 'Version Control', percentage: 94, level: 'Expert' },
    { name: 'GitHub', category: 'Version Control', percentage: 90, level: 'Expert' },
    { name: 'Vercel / Netlify', category: 'Cloud', percentage: 92, level: 'Expert' },
    { name: 'Google Gemini API', category: 'AI', percentage: 88, level: 'Advanced' },
    { name: 'Docker', category: 'Others', percentage: 80, level: 'Advanced' }
  ];

  const skillList = skills && skills.length > 0 ? skills : defaultSkills;

  // Group skills by category
  const categories = ['Frontend', 'Backend', 'Database', 'Version Control', 'Cloud', 'AI', 'Others'];
  const groupedSkills = categories.reduce((acc, cat) => {
    acc[cat] = skillList.filter((s) => s.category === cat);
    return acc;
  }, {});

  const [activeCategory, setActiveCategory] = useState('Frontend');

  const handleTabChange = (event, newValue) => {
    setActiveCategory(newValue);
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-dark-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Our Skills</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Technical Superpowers Grouped by Domain
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Buttons for Categories */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'center', mb: 6 }}>
          <Tabs
            value={activeCategory}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            textColor="primary"
            indicatorColor="primary"
          >
            {categories.map((cat) => (
              <Tab
                key={cat}
                label={cat}
                value={cat}
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  px: 3,
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Active Category Display Tray */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-6 md:p-10 rounded-3xl border border-white/20 dark:border-white/5 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {groupedSkills[activeCategory]?.length > 0 ? (
              groupedSkills[activeCategory].map((skill, index) => (
                <SkillBar
                  key={skill._id || index}
                  name={skill.name}
                  percentage={skill.percentage}
                  level={skill.level}
                />
              ))
            ) : (
              <div className="col-span-2 text-center text-gray-500 py-10">
                No skills defined in this category yet.
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
