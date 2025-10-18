import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaReact } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-dark-card border-t border-dark-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-gray-400">Built with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              <FaHeart className="text-red-500" />
            </motion.div>
            <span className="text-gray-400">using</span>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <FaReact className="text-neon-blue" />
            </motion.div>
            <span className="text-gray-400">&</span>
            <motion.div
              whileHover={{ scale: 1.1 }}
            >
              <SiTailwindcss className="text-neon-green" />
            </motion.div>
          </div>
          
          <motion.p
            className="text-gray-400 text-sm"
            whileHover={{ color: '#00d4ff' }}
            transition={{ duration: 0.3 }}
          >
            © 2025 Abrar Warunkar | Built with React & Tailwind CSS
          </motion.p>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-neon-blue to-neon-green rounded-full mx-auto mt-4"
          />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;