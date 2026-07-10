import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaUserShield, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please fill in all credentials.');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-20 relative">
        {/* Background Accent */}
        <div className="glow-spot-1 top-10 left-10 opacity-30 pointer-events-none" />
        <div className="glow-spot-2 bottom-10 right-10 opacity-30 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 mb-6 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Portfolio</span>
          </Link>

          {/* Card Wrapper */}
          <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/20 dark:border-white/5 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 rounded-xl bg-brand-50 dark:bg-dark-800 text-brand-650 dark:text-brand-400 flex items-center justify-center shadow-inner">
                <FaUserShield className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Admin Portal</h1>
              <p className="text-xs text-gray-400 dark:text-gray-500">Sign in to update project items and website settings.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-gray-550 dark:text-gray-400">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@team.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-gray-50 dark:bg-dark-805 text-gray-900 dark:text-white border border-gray-205 dark:border-dark-700 focus:outline-none focus:border-brand-500 transition-all"
                    required
                  />
                  <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-550 w-4 h-4" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-semibold text-gray-550 dark:text-gray-400">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-gray-50 dark:bg-dark-805 text-gray-900 dark:text-white border border-gray-205 dark:border-dark-700 focus:outline-none focus:border-brand-500 transition-all"
                    required
                  />
                  <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-550 w-4 h-4" />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-4 rounded-xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-550 disabled:opacity-50 hover:shadow-lg hover:shadow-brand-650/15 transition-all flex items-center justify-center active:scale-95 cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Access Dashboard</span>
                )}
              </button>
            </form>

            <div className="text-center pt-2">
              <span className="text-[10px] text-gray-405">
                Default Access Credentials: <strong className="text-brand-600 dark:text-brand-400">admin@team.com</strong> / <strong className="text-brand-600 dark:text-brand-400">adminpassword</strong>
              </span>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminLogin;
