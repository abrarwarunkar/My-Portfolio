import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaSpinner } from 'react-icons/fa';

// ─────────────────────────────────────────────────────────────
//  EmailJS Configuration
//  1. Go to https://www.emailjs.com and create a free account
//  2. Add an Email Service (Gmail) → copy your Service ID below
//  3. Create an Email Template → copy your Template ID below
//  4. Go to Account → API Keys → copy your Public Key below
//
//  Required template variables (add these in your EmailJS template):
//    {{from_name}}   – sender's name
//    {{from_email}}  – sender's email
//    {{subject}}     – email subject
//    {{message}}     – message body
//    {{to_name}}     – your name (set as "Abrar Warunkar" in template)
// ─────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const contactItems = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'warunkarabrar@gmail.com',
      href: 'mailto:warunkarabrar@gmail.com',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'github.com/abrarwarunkar',
      href: 'https://github.com/abrarwarunkar',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/abrar-warunkar',
      href: 'https://www.linkedin.com/in/abrar-warunkar/',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'India 🇮🇳',
      href: null,
    },
  ];

  return (
    <section id="contact" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-void)' }}>
      {/* Background orbs */}
      <div className="orb orb-cyan absolute w-72 h-72 left-[-80px] bottom-20" />
      <div className="orb orb-purple absolute w-64 h-64 right-[-60px] top-20" />
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3">// let's connect</div>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-cv-muted mt-4 max-w-lg mx-auto text-sm">
            Available for freelance projects, full-time roles, and exciting collaborations. Let's build something extraordinary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Availability badge */}
            <div className="cv-card p-5 inline-flex items-start gap-4 w-full">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, rgba(109,221,255,0.2), rgba(175,136,255,0.2))' }}
              >
                <span className="text-lg">💼</span>
              </div>
              <div>
                <p className="text-cv-text font-semibold text-sm">Available for Opportunities</p>
                <p className="text-cv-muted text-xs mt-1">
                  Open to full-time SDE roles, freelance projects, and open-source collaborations.
                </p>
              </div>
            </div>

            {/* Contact items */}
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="cv-card p-4 flex items-center gap-4"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(109,221,255,0.1)', border: '1px solid rgba(109,221,255,0.2)' }}
                >
                  <Icon className="text-cv-cyan" size={15} />
                </div>
                <div>
                  <p className="text-cv-muted text-xs font-mono">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-cv-text text-sm hover:text-cv-cyan transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-cv-text text-sm">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="cv-card p-8">
              {/* Success state */}
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="text-5xl mb-4">🚀</div>
                  <h3 className="text-cv-text font-semibold text-lg mb-2">Message Sent!</h3>
                  <p className="text-cv-muted text-sm">
                    Thanks for reaching out — I'll get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  {/* Error banner */}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg px-4 py-3 text-sm text-red-400 font-mono"
                      style={{ background: 'rgba(255,100,100,0.08)', border: '1px solid rgba(255,100,100,0.25)' }}
                    >
                      ⚠ Something went wrong. Please try emailing directly at{' '}
                      <a href="mailto:warunkarabrar@gmail.com" className="underline hover:text-red-300">
                        warunkarabrar@gmail.com
                      </a>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-cv-muted text-xs font-mono mb-2 uppercase tracking-wider" htmlFor="name">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="from_name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="cv-input"
                        placeholder="Your name"
                        disabled={status === 'sending'}
                      />
                    </div>
                    <div>
                      <label className="block text-cv-muted text-xs font-mono mb-2 uppercase tracking-wider" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="from_email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="cv-input"
                        placeholder="you@example.com"
                        disabled={status === 'sending'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cv-muted text-xs font-mono mb-2 uppercase tracking-wider" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="cv-input"
                      placeholder="What's this about?"
                      disabled={status === 'sending'}
                    />
                  </div>

                  <div>
                    <label className="block text-cv-muted text-xs font-mono mb-2 uppercase tracking-wider" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="cv-input resize-none"
                      placeholder="Tell me about your project, idea, or opportunity..."
                      disabled={status === 'sending'}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={status !== 'sending' ? { scale: 1.02, y: -2 } : {}}
                    whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
                    className="w-full btn-primary flex items-center justify-center gap-2 py-3 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <FaSpinner className="animate-spin" size={13} />
                        Sending…
                      </>
                    ) : (
                      <>
                        <FaPaperPlane size={13} />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  {/* EmailJS setup notice — remove once configured */}
                  {EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' && (
                    <p className="text-xs text-center font-mono mt-2" style={{ color: 'rgba(255,180,0,0.7)' }}>
                      ⚙ EmailJS not yet configured — see comments in Contact.jsx
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;