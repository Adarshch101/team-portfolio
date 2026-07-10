import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaPaperPlane } from 'react-icons/fa';
import { TextField } from '@mui/material';
import { submitContactMessage } from '../services/api';

const Contact = ({ settings }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter your name');
      return false;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    if (!formData.message.trim()) {
      toast.error('Please enter a message');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await submitContactMessage(formData);
      if (response.data.success) {
        toast.success('Your message has been sent successfully! We will get back to you shortly.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: ''
        });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            Ready to Build Something Amazing?
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact details & Google map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white">Contact Information</h4>
              <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                Have a project in mind, need system architecture advice, or want to hire us on contract? Send us a message and we'll reply within 24 hours.
              </p>

              {/* Information Blocks */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-brand-50 dark:bg-dark-800 text-brand-600 dark:text-brand-400">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Us</h5>
                    <a
                      href={`mailto:${settings?.contactEmail || 'hello@apexdevs.com'}`}
                      className="text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-brand-600"
                    >
                      {settings?.contactEmail || 'hello@apexdevs.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-brand-50 dark:bg-dark-800 text-brand-600 dark:text-brand-400">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400">Call Us</h5>
                    <a
                      href={`tel:${settings?.contactPhone || '+1 (415) 555-0142'}`}
                      className="text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-brand-600"
                    >
                      {settings?.contactPhone || '+1 (415) 555-0142'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-brand-50 dark:bg-dark-800 text-brand-600 dark:text-brand-400">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400">Our Location</h5>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      {settings?.contactLocation || 'San Francisco, CA & Worldwide Remote'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mockup */}
            <div className="glass-card rounded-2xl overflow-hidden border border-white/20 dark:border-white/5 h-64 shadow-md relative group">
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d100939.98555098464!2d-122.5076401!3d37.757815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.1) grayscale(0.2) opacity(0.8)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-brand-500/5 dark:bg-brand-500/0 pointer-events-none group-hover:bg-brand-500/0 transition-colors" />
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 md:p-10 rounded-3xl border border-white/20 dark:border-white/5 shadow-xl h-full"
            >
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Send Us a Message</h4>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <TextField
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    fullWidth
                    required
                    variant="outlined"
                    className="bg-white/40 dark:bg-dark-800/40 rounded-xl"
                  />

                  <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@company.com"
                    fullWidth
                    required
                    variant="outlined"
                    className="bg-white/40 dark:bg-dark-800/40 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <TextField
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 (555) 123-4567"
                    fullWidth
                    variant="outlined"
                    className="bg-white/40 dark:bg-dark-800/40 rounded-xl"
                  />

                  <TextField
                    label="Company Name"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Acme Corp"
                    fullWidth
                    variant="outlined"
                    className="bg-white/40 dark:bg-dark-800/40 rounded-xl"
                  />
                </div>

                <TextField
                  label="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project goals or inquiries..."
                  fullWidth
                  required
                  multiline
                  rows={4}
                  variant="outlined"
                  className="bg-white/40 dark:bg-dark-800/40 rounded-xl"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-50 hover:shadow-lg hover:shadow-brand-650/20 transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FaPaperPlane className="w-3.5 h-3.5" />
                      <span>Send Inquiries</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
