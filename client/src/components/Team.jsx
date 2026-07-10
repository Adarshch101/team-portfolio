import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaDownload, FaMapMarkerAlt, FaBriefcase, FaTimes, FaGlobe } from 'react-icons/fa';
import { Dialog, Slide, Tooltip } from '@mui/material';

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const Team = ({ teamMembers }) => {
  const [selectedMember, setSelectedMember] = useState(null);

  // Default team in case db is not loaded yet
  const defaultMembers = [
    {
      name: 'Alex Rivera',
      designation: 'Lead Full-Stack Architect',
      bio: 'Senior Software Engineer with 8+ years of experience specializing in Node.js backend systems, microservices, and React application structure.',
      experience: '8+ Years',
      location: 'Austin, TX',
      skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'REST APIs', 'Cloud (Render/Vercel)'],
      techStack: ['React', 'Node', 'Express', 'MongoDB', 'Docker', 'Git', 'Vercel'],
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        email: 'alex@apexdevs.com'
      },
      resumeUrl: '#',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Jessica Chen',
      designation: 'UI/UX Designer & Frontend Engineer',
      bio: 'Creative frontend developer focused on building interactive, animated, responsive web interfaces with custom Framer Motion transitions and premium SaaS layouts.',
      experience: '6 Years',
      location: 'Los Angeles, CA',
      skills: ['Tailwind CSS', 'Framer Motion', 'React.js', 'Material UI', 'HTML/CSS/JS', 'Figma Design', 'Responsive Development'],
      techStack: ['React', 'Tailwind', 'JavaScript', 'HTML', 'CSS', 'GitHub', 'Netlify'],
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        email: 'jessica@apexdevs.com'
      },
      resumeUrl: '#',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Marcus Vance',
      designation: 'Backend & AI Integration Engineer',
      bio: 'Core system engineer focused on SQL/PLSQL optimizations, enterprise databases (Oracle/MySQL), custom OpenAI/Gemini AI integrations, and background automation scripts.',
      experience: '7 Years',
      location: 'Chicago, IL',
      skills: ['Java', 'Python', 'Oracle SQL & PL/SQL', 'Gemini & OpenAI API', 'Docker/Linux', 'APIs & JWT Auth', 'ETL/PySpark'],
      techStack: ['Node', 'Express', 'Python', 'Oracle', 'MySQL', 'Gemini', 'Postman'],
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        email: 'marcus@apexdevs.com'
      },
      resumeUrl: '#',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const list = teamMembers && teamMembers.length > 0 ? teamMembers : defaultMembers;

  return (
    <section id="team" className="py-24 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-10 w-72 h-72 rounded-full bg-brand-500/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Our Core Team</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Meet the Engineers & Architects
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Members Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((member, i) => (
            <motion.div
              key={member._id || i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl overflow-hidden border border-white/20 dark:border-white/5 shadow-lg relative flex flex-col h-full hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Member Profile Image */}
              <div className="relative overflow-hidden aspect-[4/3] bg-gray-200 dark:bg-dark-800">
                <img
                  src={member.imageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300'}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <span className="absolute bottom-4 left-4 inline-flex items-center px-2.5 py-1 rounded bg-brand-600/90 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                  {member.experience} EXP
                </span>
              </div>

              {/* Basic Info */}
              <div className="p-6 flex flex-col flex-1">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {member.name}
                </h4>
                <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mb-3">
                  {member.designation}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-6 leading-relaxed">
                  {member.bio}
                </p>

                {/* Social Quick Links */}
                <div className="flex items-center space-x-3 mt-auto mb-6">
                  {member.socialLinks?.linkedin && (
                    <a
                      href={member.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded bg-gray-100 dark:bg-dark-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 transition-all text-gray-600 dark:text-gray-400"
                    >
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.socialLinks?.github && (
                    <a
                      href={member.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded bg-gray-100 dark:bg-dark-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 transition-all text-gray-600 dark:text-gray-400"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                  )}
                  {member.socialLinks?.email && (
                    <a
                      href={`mailto:${member.socialLinks.email}`}
                      className="p-2 rounded bg-gray-100 dark:bg-dark-800 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 transition-all text-gray-600 dark:text-gray-400"
                    >
                      <FaEnvelope className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Expand trigger */}
                <button
                  onClick={() => setSelectedMember(member)}
                  className="w-full py-2.5 rounded-xl border border-brand-500/20 dark:border-brand-500/10 hover:border-brand-600 text-brand-600 dark:text-brand-400 dark:hover:text-brand-300 text-xs font-semibold text-center hover:bg-brand-600/5 transition-all"
                >
                  View Tech & Skills
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expandable Glassmorphic Modal overlay */}
      <Dialog
        open={Boolean(selectedMember)}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setSelectedMember(null)}
        PaperProps={{
          className: 'glass-card border border-white/20 dark:border-white/5 rounded-3xl overflow-hidden max-w-2xl w-full m-4 shadow-2xl relative',
          style: { backgroundColor: 'transparent' }
        }}
      >
        {selectedMember && (
          <div className="relative flex flex-col bg-white/95 dark:bg-dark-900/95 backdrop-blur-md">
            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white transition-colors"
              aria-label="Close details"
            >
              <FaTimes className="w-4 h-4" />
            </button>

            <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[85vh]">
              {/* Header Profile Row */}
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left pb-6 border-b border-gray-100 dark:border-dark-800">
                <img
                  src={selectedMember.imageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                  alt={selectedMember.name}
                  className="w-24 h-24 rounded-2xl object-cover shadow-md border-2 border-brand-500/20"
                />
                <div className="space-y-1.5">
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">
                    {selectedMember.name}
                  </h4>
                  <p className="text-brand-600 dark:text-brand-400 font-bold text-sm">
                    {selectedMember.designation}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center sm:justify-start text-xs text-gray-500 dark:text-gray-400 pt-1">
                    <span className="flex items-center space-x-1">
                      <FaBriefcase className="w-3.5 h-3.5 text-brand-500" />
                      <span>{selectedMember.experience} Experience</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <FaMapMarkerAlt className="w-3.5 h-3.5 text-red-500" />
                      <span>{selectedMember.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Narrative Bio */}
              <div>
                <h5 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-2">Biography</h5>
                <p className="text-sm text-gray-600 dark:text-gray-305 leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>

              {/* Tech Stack List */}
              {selectedMember.techStack?.length > 0 && (
                <div>
                  <h5 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3">Favorite Stack</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-brand-950/40 text-indigo-600 dark:text-brand-400 border border-indigo-100 dark:border-brand-900/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Skill Badges */}
              {selectedMember.skills?.length > 0 && (
                <div>
                  <h5 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3">Key Proficiencies</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-semibold rounded-lg bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-dark-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Links Tray */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-dark-800">
                {/* Social Buttons */}
                <div className="flex items-center space-x-3">
                  {selectedMember.socialLinks?.linkedin && (
                    <Tooltip title="View LinkedIn Profile" arrow>
                      <a
                        href={selectedMember.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-650 text-white hover:bg-indigo-500 text-xs font-bold transition-all shadow-md shadow-indigo-600/10"
                      >
                        <FaLinkedin />
                        <span>LinkedIn</span>
                      </a>
                    </Tooltip>
                  )}
                  {selectedMember.socialLinks?.github && (
                    <Tooltip title="View GitHub Repositories" arrow>
                      <a
                        href={selectedMember.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gray-900 dark:bg-dark-700 text-white hover:bg-gray-800 dark:hover:bg-dark-600 text-xs font-bold transition-all shadow-md"
                      >
                        <FaGithub />
                        <span>GitHub</span>
                      </a>
                    </Tooltip>
                  )}
                </div>

                {/* Resume and Email downloads */}
                <div className="flex items-center space-x-3">
                  {selectedMember.socialLinks?.email && (
                    <Tooltip title="Send Direct Email" arrow>
                      <a
                        href={`mailto:${selectedMember.socialLinks.email}`}
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-dark-850 hover:bg-gray-50 dark:hover:bg-dark-800 text-gray-700 dark:text-gray-300 text-xs font-bold transition-all"
                      >
                        <FaEnvelope />
                        <span>Email</span>
                      </a>
                    </Tooltip>
                  )}
                  {selectedMember.resumeUrl && (
                    <Tooltip title="Download CV Profile" arrow>
                      <a
                        href={selectedMember.resumeUrl}
                        download
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 dark:bg-dark-800 text-brand-700 dark:text-brand-400 border border-brand-200/50 dark:border-dark-750 hover:bg-brand-100/50 dark:hover:bg-dark-700 text-xs font-bold transition-all"
                      >
                        <FaDownload />
                        <span>Resume</span>
                      </a>
                    </Tooltip>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
};

export default Team;
