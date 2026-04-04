import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from 'react-icons/fa';

const ROLES = [
  'Full Stack Developer',
  'React & Node.js Engineer',
  'AI/ML Enthusiast',
  'Cloud-Native Builder',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = ROLES[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-mesh">
      {/* Background Orbs */}
      <div className="orb orb-cyan absolute w-96 h-96 top-10 left-[-100px]" />
      <div className="orb orb-purple absolute w-72 h-72 bottom-20 right-[-60px]" />
      <div className="orb orb-cyan absolute w-48 h-48 top-1/2 right-1/4" style={{ animationDelay: '-4s' }} />

      {/* Geometric accent line */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-cv-cyan/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-cv-cyan" />
              <span className="section-label text-cv-cyan tracking-widest uppercase text-xs">
                Software Engineer & Builder
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-6xl xl:text-7xl font-black mb-4 leading-tight tracking-tight"
              style={{ letterSpacing: '-0.03em' }}
            >
              <span className="text-cv-text">Abrar</span>
              <br />
              <span className="gradient-text">Warunkar</span>
            </motion.h1>

            {/* Typing subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 mb-6 h-8"
            >
              <span className="text-cv-purple font-mono text-sm">{'>'}</span>
              <span className="text-cv-cyan font-mono text-lg font-medium">
                {displayed}
                <span className="typing-cursor" />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-cv-muted text-base md:text-lg leading-relaxed mb-10 max-w-xl"
            >
              Aspiring SDE passionate about building scalable, impactful web products.
              Specializing in Java, Spring Boot, React, Node.js, TypeScript, and cloud-native architectures.
              Currently pursuing B.Tech in Electronics &amp; Telecom with AI/ML honors.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                View Projects <FaArrowRight size={12} />
              </motion.a>
              <motion.a
                href="https://drive.google.com/drive/folders/1u5JUE0I5xReSLjjvO4Q3dqMOvPfqT3q6"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-ghost flex items-center gap-2 text-sm"
              >
                <FaDownload size={12} /> Download CV
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex gap-4 items-center"
            >
              <span className="text-cv-muted text-xs font-mono">{'// follow me'}</span>
              {[
                { Icon: FaGithub, href: 'https://github.com/abrarwarunkar', label: 'GitHub' },
                { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/abrar-warunkar/', label: 'LinkedIn' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  className="p-3 cv-card text-cv-muted hover:text-cv-cyan transition-colors duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column — Floating code card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute inset-0 bg-cv-cyan/10 rounded-2xl blur-3xl scale-110" />
              <div className="relative cv-card p-8 max-w-sm w-full font-mono text-sm leading-relaxed">
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-cv-border/30">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-2 text-cv-muted text-xs">abrar.config.js</span>
                </div>
                <div className="space-y-1">
                  <span className="text-cv-purple">const </span>
                  <span className="text-cv-cyan">developer</span>
                  <span className="text-cv-text"> = {'{'}</span>
                  {[
                    { key: '  name', value: '"Abrar Warunkar"', color: 'text-green-400' },
                    { key: '  role', value: '"Full Stack Dev"', color: 'text-green-400' },
                    { key: '  stack', value: '["React", "Node", "TS"]', color: 'text-yellow-400' },
                    { key: '  cloud', value: '["AWS", "Docker"]', color: 'text-yellow-400' },
                    { key: '  status', value: '"open to work ✓"', color: 'text-cv-cyan' },
                    { key: '  coffee', value: 'Infinity', color: 'text-orange-400' },
                  ].map(({ key, value, color }) => (
                    <div key={key} className="flex">
                      <span className="text-cv-muted">{key}</span>
                      <span className="text-cv-text">: </span>
                      <span className={color}>{value}</span>
                      <span className="text-cv-muted">,</span>
                    </div>
                  ))}
                  <span className="text-cv-text">{'}'}</span>
                </div>
                {/* Blinking cursor line */}
                <div className="mt-4 flex items-center gap-2 text-cv-muted">
                  <span className="text-cv-cyan">~</span>
                  <span className="text-cv-cyan/60">$ </span>
                  <span className="typing-cursor" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-cv-muted text-xs font-mono">scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-cv-cyan/60 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;