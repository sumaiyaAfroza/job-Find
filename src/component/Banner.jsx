import React from 'react';
import { motion } from 'framer-motion';

// Animation variants
const bannerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stepHover = {
  scale: 1.05,
  transition: { duration: 0.3 },
};

const Banner = () => {
  return (
    <div>
      {/* Hero Section with Gradient */}
      <section className="bg-gradient-to-r from-sky-100 via-indigo-100 to-sky-50 py-16 px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Left Content */}
          <motion.div initial="hidden" animate="visible" variants={bannerVariants}>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Discover Your Dream Job with Job Track
            </motion.h1>
            <motion.p 
              className="text-lg text-gray-700 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Job Track is your one-stop platform to explore thousands of job opportunities across various companies. Easily browse listings, check requirements, and apply confidently.
            </motion.p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <img 
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" 
              alt="Job search illustration" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      
      <section className=" py-20 px-6 md:px-12 lg:px-24">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-700 text-lg">
            Simple steps to land your ideal job using Job Track.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-10"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          {/* Step 1 */}
          <motion.div 
            className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition"
            variants={stepVariants}
            whileHover={stepHover}
          >
            <div className="text-blue-600 text-4xl font-bold mb-4">1</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Browse Jobs</h3>
            <p className="text-gray-600">
              Explore job listings from various companies, filtered by your interests and skills.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition"
            variants={stepVariants}
            whileHover={stepHover}
          >
            <div className="text-blue-600 text-4xl font-bold mb-4">2</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Check Requirements</h3>
            <p className="text-gray-600">
              Review the job descriptions, qualifications, and responsibilities before applying.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition"
            variants={stepVariants}
            whileHover={stepHover}
          >
            <div className="text-blue-600 text-4xl font-bold mb-4">3</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Apply Easily</h3>
            <p className="text-gray-600">
              Apply directly through our platform and track your application status in one place.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Banner;
