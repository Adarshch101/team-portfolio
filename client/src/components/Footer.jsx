import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaTwitter, FaArrowUp } from 'react-icons/fa';

const Footer = ({ settings, teamMembers, services }) => {
  const location = useLocation();

  const handleScrollClick = (e, href) => {
    if (location.pathname !== '/') {
      return;
    }
    
    e.preventDefault();
    const id = href.replace('/#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-dark-900 border-t border-gray-200 dark:border-dark-800 text-gray-600 dark:text-gray-400 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About Triad */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            {settings?.teamName || 'ApexDevs'}
          </h4>
          <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            {settings?.teamTagline || 'Engineering premium full-stack products for modern digital agencies.'}
          </p>
          <div className="flex space-x-4 pt-2">
            {settings?.socialLinks?.linkedin && (
              <a
                href={settings.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-dark-800 shadow-md hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
            )}
            {settings?.socialLinks?.github && (
              <a
                href={settings.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-dark-800 shadow-md hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            )}
            {settings?.socialLinks?.twitter && (
              <a
                href={settings.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-dark-800 shadow-md hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h5 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
            Quick Links
          </h5>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/#home" onClick={(e) => handleScrollClick(e, '/#home')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Home</a>
            </li>
            <li>
              <a href="/#about" onClick={(e) => handleScrollClick(e, '/#about')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">About</a>
            </li>
            <li>
              <a href="/#team" onClick={(e) => handleScrollClick(e, '/#team')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Our Team</a>
            </li>
            <li>
              <a href="/#projects" onClick={(e) => handleScrollClick(e, '/#projects')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Projects</a>
            </li>
            <li>
              <a href="/#contact" onClick={(e) => handleScrollClick(e, '/#contact')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-4">
          <h5 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
            Our Services
          </h5>
          <ul className="space-y-2 text-sm">
            {services && services.length > 0 ? (
              services.slice(0, 5).map((service) => (
                <li key={service._id}>
                  <a href="/#services" onClick={(e) => handleScrollClick(e, '/#services')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {service.title}
                  </a>
                </li>
              ))
            ) : (
              <>
                <li><a href="/#services" onClick={(e) => handleScrollClick(e, '/#services')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Full Stack Web Dev</a></li>
                <li><a href="/#services" onClick={(e) => handleScrollClick(e, '/#services')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Backend APIs</a></li>
                <li><a href="/#services" onClick={(e) => handleScrollClick(e, '/#services')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Database Tuning</a></li>
                <li><a href="/#services" onClick={(e) => handleScrollClick(e, '/#services')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">AI Integrations</a></li>
              </>
            )}
          </ul>
        </div>

        {/* Team Members */}
        <div className="space-y-4">
          <h5 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
            Our Team
          </h5>
          <ul className="space-y-2 text-sm">
            {teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <li key={member._id}>
                  <a href="/#team" onClick={(e) => handleScrollClick(e, '/#team')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {member.name} — <span className="text-xs text-gray-400">{member.designation.split(' ')[0]}</span>
                  </a>
                </li>
              ))
            ) : (
              <>
                <li><a href="/#team" onClick={(e) => handleScrollClick(e, '/#team')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Alex Rivera</a></li>
                <li><a href="/#team" onClick={(e) => handleScrollClick(e, '/#team')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Jessica Chen</a></li>
                <li><a href="/#team" onClick={(e) => handleScrollClick(e, '/#team')} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Marcus Vance</a></li>
              </>
            )}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-200 dark:border-dark-800 flex flex-col md:flex-row items-center justify-between text-xs space-y-4 md:space-y-0">
        <div>
          &copy; {currentYear} {settings?.teamName || 'ApexDevs Studio'}. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:underline hover:text-brand-600 dark:hover:text-brand-400">Privacy Policy</a>
          <a href="#" className="hover:underline hover:text-brand-600 dark:hover:text-brand-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
