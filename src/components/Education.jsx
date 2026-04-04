import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaBrain } from 'react-icons/fa';

const Education = () => {
  return (
    <section id="education" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-void)' }}>
      <div className="orb orb-cyan absolute w-72 h-72 right-[-80px] top-1/2 -translate-y-1/2" />
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="section-label mb-3">{'// education'}</div>
          <h2 className="section-title">
            Academic <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ scale: 1.01 }}
          className="cv-card p-8"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Icon */}
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(109,221,255,0.2), rgba(175,136,255,0.2))',
                border: '1px solid rgba(109, 221, 255, 0.3)',
              }}
            >
              <FaGraduationCap className="text-cv-cyan text-2xl" />
            </motion.div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="text-xl font-bold text-cv-text mb-1">
                    Bachelor of Technology (B.Tech)
                  </h3>
                  <h4 className="text-cv-cyan font-semibold">
                    Electronics &amp; Telecommunications Engineering
                  </h4>
                </div>
                <div className="flex items-center gap-2 text-cv-cyan/70 font-mono text-sm">
                  <FaCalendarAlt size={12} />
                  <span>2022 — 2026</span>
                </div>
              </div>

              <p className="text-cv-muted text-sm mb-5 font-semibold">
                Vidyalankar Institute of Technology, Mumbai
              </p>

              {/* Specialization card */}
              <div
                className="rounded-xl p-4"
                style={{ background: 'var(--cv-card-highest)', border: '1px solid rgba(175, 136, 255, 0.2)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <FaBrain className="text-cv-purple" size={14} />
                  <h5 className="text-cv-purple text-sm font-semibold font-mono">
                    Honors Specialization
                  </h5>
                </div>
                <p className="text-cv-text text-sm font-medium mb-1">
                  Data Analytics &amp; Machine Learning
                </p>
                <p className="text-cv-muted text-xs leading-relaxed">
                  Focused on advanced data science techniques, machine learning algorithms,
                  and artificial intelligence applications in modern technology solutions.
                </p>
              </div>

              {/* Progress bar */}
              <div className="mt-5">
                <div className="flex justify-between text-xs font-mono text-cv-muted mb-1.5">
                  <span>Degree Progress</span>
                  <span className="text-cv-cyan">Year 4 / Final</span>
                </div>
                <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--cv-card-highest)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '95%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #6dddff, #af88ff)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="glow-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
};

export default Education;