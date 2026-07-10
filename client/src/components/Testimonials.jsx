import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { getTestimonials } from '../services/api';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const defaultTestimonials = [
    {
      name: 'Sarah Jenkins',
      company: 'Nexus Global Inc.',
      review: 'The CRM Dashboard designed by ApexDevs transformed our operations. Their MERN stack architecture is incredibly fast, and their attention to modern styling makes the platform a joy to use every day.',
      rating: 5,
      clientPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Daniel Kojo',
      company: 'SaaSify Platforms',
      review: 'Integrating the Google Gemini API into our ticketing flow was a complex challenge, but Marcus and Alex handled it flawlessly. Automated replies are highly contextual, saving our team 30+ hours weekly.',
      rating: 5,
      clientPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Elena Rostova',
      company: 'Vibe Retail LLC',
      review: 'Jessica has a marvelous eye for animations. Our online boutique shop looks sleek, performs brilliantly on mobile, and the glassmorphism aesthetic has received countless compliments from our customers.',
      rating: 5,
      clientPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    }
  ];

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await getTestimonials();
        if (response.data.success && response.data.data.length > 0) {
          setTestimonials(response.data.data);
        } else {
          setTestimonials(defaultTestimonials);
        }
      } catch (error) {
        console.error('Failed to load testimonials:', error);
        setTestimonials(defaultTestimonials);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        className={`w-4.5 h-4.5 ${
          i < rating ? 'text-amber-400' : 'text-gray-200 dark:text-dark-700'
        }`}
      />
    ));
  };

  if (loading) return null;

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold mb-3">Client Feedback</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-sans">
            What Clients Say About ApexDevs
          </h3>
          <div className="w-12 h-1 bg-brand-600 dark:bg-brand-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Carousel Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 md:p-12 rounded-3xl border border-white/20 dark:border-white/5 shadow-xl relative text-center flex flex-col items-center"
              >
                {/* Quote Icon */}
                <FaQuoteLeft className="w-10 h-10 text-brand-100 dark:text-dark-800 absolute top-8 left-8 pointer-events-none" />

                {/* Photo */}
                <img
                  src={current.clientPhoto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'}
                  alt={current.name}
                  className="w-20 h-20 rounded-full object-cover shadow-md border-2 border-brand-500/20 mb-6"
                />

                {/* Stars */}
                <div className="flex justify-center space-x-1 mb-6">
                  {renderStars(current.rating)}
                </div>

                {/* Review Text */}
                <blockquote className="text-base md:text-lg text-gray-700 dark:text-gray-205 italic leading-relaxed max-w-2xl mb-8">
                  "{current.review}"
                </blockquote>

                {/* Author Info */}
                <cite className="not-italic">
                  <h4 className="text-base font-bold text-gray-900 dark:text-white">
                    {current.name}
                  </h4>
                  <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-widest mt-1">
                    {current.company}
                  </p>
                </cite>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-gray-100 dark:bg-dark-800 hover:bg-brand-650 hover:text-white dark:hover:bg-brand-600 text-gray-600 dark:text-gray-400 transition-colors shadow-md active:scale-95"
              aria-label="Previous testimonial"
            >
              <FaChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-semibold tracking-wider text-gray-400 dark:text-gray-500">
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-gray-100 dark:bg-dark-800 hover:bg-brand-650 hover:text-white dark:hover:bg-brand-600 text-gray-600 dark:text-gray-400 transition-colors shadow-md active:scale-95"
              aria-label="Next testimonial"
            >
              <FaChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
