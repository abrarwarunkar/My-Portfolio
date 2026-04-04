import React from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaCloud, FaCertificate } from 'react-icons/fa';

const certifications = [
  {
    title: 'AWS Academy Cloud Foundations',
    provider: 'Amazon Web Services',
    Icon: FaAws,
    description: 'Comprehensive understanding of AWS cloud services, architecture, and best practices for cloud infrastructure.',
    accentColor: '#ff9900',
    badge: 'Cloud',
  },
  {
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    provider: 'Oracle',
    Icon: FaCloud,
    description: 'Foundational knowledge of Oracle Cloud Infrastructure services, deployment models, and enterprise solutions.',
    accentColor: '#f80000',
    badge: 'Cloud',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-surface)' }}>
      <div className="orb orb-purple absolute w-80 h-80 left-[-100px] top-1/3" />
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="section-label mb-3">{'// certifications'}</div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="cv-card p-6 relative overflow-hidden"
            >
              {/* Glow dot top-left */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.accentColor}60, transparent)` }}
              />

              <div className="flex items-start gap-4">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `rgba(${cert.accentColor === '#ff9900' ? '255,153,0' : '248,0,0'}, 0.1)`,
                    border: `1px solid ${cert.accentColor}40`,
                  }}
                >
                  <cert.Icon style={{ color: cert.accentColor }} size={22} />
                </motion.div>

                <div className="flex-1">
                  {/* Badge */}
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded mb-2 inline-block"
                    style={{ color: cert.accentColor, background: `${cert.accentColor}15`, border: `1px solid ${cert.accentColor}30` }}
                  >
                    {cert.badge}
                  </span>

                  <h3 className="text-cv-text font-semibold text-sm leading-snug mb-1">{cert.title}</h3>
                  <p className="font-mono text-xs mb-3" style={{ color: cert.accentColor }}>{cert.provider}</p>
                  <p className="text-cv-muted text-xs leading-relaxed">{cert.description}</p>

                  {/* Animated progress line */}
                  <div className="mt-4 h-0.5 rounded-full overflow-hidden" style={{ background: 'var(--cv-card-highest)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.2 + 0.3 }}
                      className="h-full"
                      style={{ background: `linear-gradient(90deg, ${cert.accentColor}, var(--cv-cyan))` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certified badge row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs text-cv-muted"
            style={{ background: 'var(--cv-card)', border: '1px solid rgba(109,221,255,0.2)' }}
          >
            <FaCertificate className="text-cv-cyan" size={12} />
            All credentials verified &amp; active
          </div>
        </motion.div>
      </div>
      <div className="glow-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
};

export default Certifications;