import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { Icon: FaGithub, href: 'https://github.com/abrarwarunkar', label: 'GitHub' },
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/abrar-warunkar/', label: 'LinkedIn' },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--cv-card)', borderTop: '1px solid rgba(109, 221, 255, 0.15)' }}>
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(109, 221, 255, 0.5), rgba(175, 136, 255, 0.5), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold font-mono gradient-text flex items-center gap-1"
          >
            <span className="text-cv-muted">&lt;</span>AW<span className="text-cv-purple">/</span><span className="text-cv-muted">&gt;</span>
          </motion.a>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-cv-muted hover:text-cv-cyan text-sm transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex justify-end gap-3">
            {socialLinks.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-2.5 rounded-lg text-cv-muted hover:text-cv-cyan transition-colors duration-200"
                style={{ background: 'var(--cv-card-high)', border: '1px solid rgba(68, 71, 86, 0.4)' }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="glow-divider mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            className="text-cv-muted text-xs font-mono flex items-center gap-1.5"
            whileHover={{ color: 'var(--cv-cyan)' }}
            transition={{ duration: 0.2 }}
          >
            Crafted with{' '}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2 }}
            >
              <FaHeart className="text-red-400" size={11} />
            </motion.span>
            {' '}code & caffeine
          </motion.p>

          <p className="text-cv-muted text-xs font-mono">
            © {new Date().getFullYear()}{' '}
            <span className="text-cv-cyan">Abrar Warunkar</span>
            {' '}— All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;