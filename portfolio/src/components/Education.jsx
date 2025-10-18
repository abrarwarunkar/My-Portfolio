import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-neon-blue">Education</span>
          </h2>
          <p className="text-gray-400 text-lg">My academic journey</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-dark-card border border-dark-border rounded-lg p-8 hover:border-neon-blue/50 transition-all duration-300"
        >
          <div className="flex items-start gap-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="bg-neon-blue/10 p-4 rounded-full border border-neon-blue/30"
            >
              <FaGraduationCap className="text-neon-blue text-2xl" />
            </motion.div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">
                Bachelor of Technology (B.Tech)
              </h3>
              
              <h4 className="text-xl text-neon-blue mb-2">
                Electronics & Telecommunications Engineering
              </h4>
              
              <div className="flex items-center gap-2 text-neon-green mb-3">
                <FaCalendarAlt />
                <span className="font-semibold">2022 - 2026</span>
              </div>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                <strong>Vidyalankar Institute of Technology</strong>
              </p>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-dark-bg border border-dark-border rounded-lg p-4"
              >
                <h5 className="text-neon-green font-semibold mb-2">Specialization:</h5>
                <p className="text-gray-300">
                  <strong>Honors in Data Analytics & Machine Learning</strong>
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  Focused on advanced data science techniques, machine learning algorithms, 
                  and artificial intelligence applications in modern technology solutions.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;