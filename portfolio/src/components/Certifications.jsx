import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaAws, FaCloud } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      title: 'AWS Academy Cloud Foundations',
      provider: 'Amazon Web Services',
      icon: FaAws,
      description: 'Comprehensive understanding of AWS cloud services, architecture, and best practices',
      color: 'text-orange-400'
    },
    {
      title: 'Oracle Cloud Infrastructure Foundations Associate',
      provider: 'Oracle',
      icon: FaCloud,
      description: 'Foundational knowledge of Oracle Cloud Infrastructure services and solutions',
      color: 'text-red-400'
    }
  ];

  return (
    <section id="certifications" className="section-padding bg-dark-card/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-neon-blue">Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg">Professional credentials and achievements</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-bg border border-dark-border rounded-lg p-6 hover:border-neon-blue/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="bg-dark-card p-3 rounded-lg border border-dark-border"
                >
                  <cert.icon className={`text-2xl ${cert.color}`} />
                </motion.div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {cert.title}
                  </h3>
                  
                  <p className="text-neon-blue font-medium mb-3">
                    {cert.provider}
                  </p>
                  
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="h-1 bg-gradient-to-r from-neon-blue to-neon-green rounded-full mt-4"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;