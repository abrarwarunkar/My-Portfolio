import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-white">Abrar</span>{' '}
            <span className="text-neon-blue glow-text">Warunkar</span>
          </motion.h1>
          
          <motion.h2
            className="text-xl md:text-2xl text-gray-300 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Aspiring Software Developer Engineer | Full-Stack & AI/ML Developer
          </motion.h2>
          
          <motion.p
            className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Building scalable, innovative solutions with code.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px #00d4ff' }}
              whileTap={{ scale: 0.95 }}
              className="bg-neon-blue text-black px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all"
            >
              <FaDownload /> View Resume
            </motion.button>
            
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/abrarwarunkar"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: '#00d4ff' }}
                className="text-gray-300 hover:text-neon-blue transition-colors p-3 border border-dark-border rounded-lg hover:border-neon-blue"
              >
                <FaGithub size={24} />
              </motion.a>
              
              <motion.a
                href="https://www.linkedin.com/in/abrar-warunkar/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: '#00d4ff' }}
                className="text-gray-300 hover:text-neon-blue transition-colors p-3 border border-dark-border rounded-lg hover:border-neon-blue"
              >
                <FaLinkedin size={24} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;