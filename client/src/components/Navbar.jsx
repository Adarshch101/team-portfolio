import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes, FaUserShield, FaSignOutAlt } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ settings }) => {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Watch scroll positions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Team', href: '/#team' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Tech Stack', href: '/#techstack' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleScrollClick = (e, href) => {
    if (location.pathname !== '/') {
      // If we are not on home, navigate to home and then scroll
      return;
    }
    
    e.preventDefault();
    const id = href.replace('/#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3 shadow-lg shadow-black/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={(e) => handleScrollClick(e, '/#home')} className="flex items-center space-x-2">
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-indigo-500 dark:from-brand-400 dark:to-indigo-300">
            {settings?.teamName || 'ApexDevs'}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollClick(e, link.href)}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}

          {/* Admin Control Links */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-dark-700 pl-6">
              <Link
                to="/admin"
                className="flex items-center space-x-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors"
                title="Go to Dashboard"
              >
                <FaUserShield />
                <span>Admin</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-sm font-medium text-red-500 hover:text-red-400 transition-colors"
                title="Log Out"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors pl-6 border-l border-gray-200 dark:border-dark-700"
            >
              Admin Login
            </Link>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors duration-200"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun className="w-4 h-4 text-amber-500" /> : <FaMoon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Navbar controls */}
        <div className="lg:hidden flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors duration-200"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun className="w-4 h-4 text-amber-500" /> : <FaMoon className="w-4 h-4" />}
          </button>

          {/* Menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-800 focus:outline-none transition-colors"
          >
            {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-white dark:bg-dark-900 border-b border-gray-100 dark:border-dark-800 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollClick(e, link.href)}
                  className="text-base font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              
              {/* Authenticated controls */}
              {isAuthenticated ? (
                <div className="flex flex-col space-y-3 pt-3 border-t border-gray-100 dark:border-dark-800">
                  <Link
                    to="/admin"
                    className="flex items-center space-x-2 text-base font-medium text-emerald-600 dark:text-emerald-400"
                  >
                    <FaUserShield />
                    <span>Admin Dashboard</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-base font-medium text-red-500 align-left text-left"
                  >
                    <FaSignOutAlt />
                    <span>Logout Admin</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-base font-medium text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-100 dark:border-dark-800"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
