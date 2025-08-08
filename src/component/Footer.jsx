import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const Footer = () => {
  // Animation variants for the footer container
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Animation variants for columns
  const columnVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: index * 0.1, ease: 'easeOut' },
    }),
  };

  // Animation variants for social icons
  const iconVariants = {
    hover: {
      scale: 1.2,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.footer
      className="bg-gray-900 text-white py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-400">JobQuest</h3>
            <p className="text-sm text-gray-400">
              Empowering your career with top opportunities and resources.
            </p>
            <div className="mt-4 flex space-x-4">
              {[
                { platform: 'Twitter', url: 'https://twitter.com' },
                { platform: 'LinkedIn', url: 'https://linkedin.com' },
                { platform: 'Facebook', url: 'https://facebook.com' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover="hover"
                  variants={iconVariants}
                  className="text-gray-400 hover:text-blue-400"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        social.platform === 'Twitter'
                          ? 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z'
                          : social.platform === 'LinkedIn'
                          ? 'M16.5 3h-9A4.5 4.5 0 003 7.5v9A4.5 4.5 0 007.5 21h9a4.5 4.5 0 004.5-4.5v-9A4.5 4.5 0 0016.5 3zM9 17H7v-7h2v7zm1-8.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm8 8.5h-2v-4c0-1-.7-1.9-1.7-1.9S13 11.5 13 12.5v4h-2v-7h2v1c.4-.6 1.1-1 2-1 1.7 0 3 1.3 3 3v4z'
                          : 'M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-9.5 15h-3v-7h3v7zm-1.5-8.5a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5zm10 8.5h-3v-4c0-1-.7-1.9-1.7-1.9S13 12.5 13 13.5v4h-3v-7h3v1c.4-.6 1.1-1 2-1 1.7 0 3 1.3 3 3v4z'
                      }
                    />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Home', 'Job Listings', 'Career Resources', 'About Us'].map((link, index) => (
                <li key={index}>
                  <Link
                    to={`/${link.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((link, index) => (
                <li key={index}>
                  <Link
                    to={`/${link.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Newsletter */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Stay Connected</h3>
            <form className="mb-4">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full text-sm text-gray-900 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <motion.button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </form>
            <div className="text-sm text-gray-400">
              <p className="mb-2">
                <a href="mailto:support@jobquest.com" className="hover:text-blue-400">
                  support@jobquest.com
                </a>
              </p>
              <p className="mb-2">
                <a href="tel:+1234567890" className="hover:text-blue-400">
                  +1 (234) 567-890
                </a>
              </p>
              <p>123 Career St, Job City, JC 12345</p>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} JobQuest. All Rights Reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;