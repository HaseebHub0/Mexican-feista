'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const socialLinks = [
    { name: 'Instagram', url: '#' },
    { name: 'Facebook', url: '#' },
    { name: 'Twitter', url: '#' },
  ];

  return (
    <motion.footer 
      className="w-full bg-[#2C0703] text-white py-12 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div className="text-center md:text-left">
          <motion.h2 
            className="text-3xl gradient-text mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Mexican Fiesta
          </motion.h2>
          <p className="text-gray-300">
            Celebrating the vibrant culture of Mexico
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center">
          <h3 className="text-xl mb-4">Quick Links</h3>
          <div className="space-y-2">
            {['Home', 'About', 'Gallery', 'Contact'].map((link) => (
              <motion.a
                key={link}
                href="#"
                className="block text-gray-300 hover:text-yellow-400"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="text-center md:text-right">
          <h3 className="text-xl mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-end space-x-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                className="text-gray-300 hover:text-yellow-400"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <motion.div 
        className="text-center mt-8 pt-8 border-t border-gray-800"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-400">
          © 2024 Mexican Fiesta. All rights reserved.
        </p>
      </motion.div>
    </motion.footer>
  );
} 