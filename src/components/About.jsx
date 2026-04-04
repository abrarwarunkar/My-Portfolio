import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaRocket, FaUsers } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const stats = [
  { icon: FaCode, value: '5+', label: 'Projects', color: 'text-cv-cyan' },
  { icon: FaBrain, value: 'AI/ML', label: 'Specialized', color: 'text-cv-purple' },
  { icon: FaRocket, value: '10+', label: 'Technologies', color: 'text-cv-cyan' },
  { icon: FaUsers, value: 'Open', label: 'To Work', color: 'text-green-400' },
];

const About = () => {
  return (
    <section id="about" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-surface)' }}>
      {/* Background accent */}
      <div className="orb orb-purple absolute w-96 h-96 right-[-150px] top-1/2 -translate-y-1/2" />
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Avatar / Left column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cv-cyan/30 to-cv-purple/30 blur-2xl scale-110" />
              <div className="relative w-72 h-72 rounded-2xl overflow-hidden border border-cv-cyan/20"
                style={{ background: 'linear-gradient(135deg, var(--cv-card-high), var(--cv-card))' }}
              >
                {/* Avatar placeholder with initials */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-black text-cv-void"
                      style={{ background: 'linear-gradient(135deg, #6dddff, #af88ff)' }}
                    >
                      AW
                    </div>
                    <p className="text-cv-cyan font-mono text-sm">abrarwarunkar</p>
                    <p className="text-cv-muted text-xs mt-1">Full Stack Dev</p>
                    {/* Status badge */}
                    <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-mono">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      Open to Work
                    </div>
                  </div>
                </div>
                {/* Corner accent lines */}
                <div className="absolute top-0 left-0 w-6 h-px bg-cv-cyan" />
                <div className="absolute top-0 left-0 w-px h-6 bg-cv-cyan" />
                <div className="absolute bottom-0 right-0 w-6 h-px bg-cv-purple" />
                <div className="absolute bottom-0 right-0 w-px h-6 bg-cv-purple" />
              </div>
            </div>
          </motion.div>

          {/* Bio / Right column */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <div className="section-label mb-2">{'// about me'}</div>
              <h2 className="section-title mb-6">
                Passionate about{' '}
                <span className="gradient-text">building things</span>{' '}
                that matter.
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="text-cv-muted text-base leading-relaxed mb-4"
            >
              I'm a software engineering student with a strong foundation in full-stack development
              and artificial intelligence. Currently pursuing B.Tech in Electronics &amp; Telecommunications
              with Honors in Data Analytics &amp; Machine Learning.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              className="text-cv-muted text-base leading-relaxed mb-10"
            >
              I love creating innovative solutions that bridge the gap between complex technology and
              user-friendly experiences. My goal is to contribute to meaningful projects that make a
              positive impact through technology — from distributed systems to AI-powered products.
            </motion.p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ icon: Icon, value, label, color }, i) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i + 2}
                  whileHover={{ scale: 1.05 }}
                  className="cv-card p-4 text-center"
                >
                  <Icon className={`${color} text-xl mx-auto mb-2`} />
                  <div className={`text-xl font-bold ${color}`}>{value}</div>
                  <div className="text-cv-muted text-xs font-mono mt-1">{label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glow-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
};

export default About;