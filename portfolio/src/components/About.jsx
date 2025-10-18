import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding bg-dark-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-8">
            About <span className="text-neon-blue">Me</span>
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <motion.p
              className="text-lg text-gray-300 leading-relaxed mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              I'm a passionate software engineering student with a strong foundation in full-stack development 
              and artificial intelligence. Currently pursuing B.Tech in Electronics & Telecommunications with 
              Honors in Data Analytics & Machine Learning.
            </motion.p>
            
            <motion.p
              className="text-lg text-gray-300 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              I love creating innovative solutions that bridge the gap between complex technology and 
              user-friendly experiences. My goal is to contribute to meaningful projects that make a 
              positive impact on society through technology.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;