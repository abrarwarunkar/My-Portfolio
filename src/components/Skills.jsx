import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    label: '01',
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++'],
    accent: 'var(--cv-cyan)',
  },
  {
    label: '02',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material-UI', 'Chart.js'],
    accent: 'var(--cv-purple)',
  },
  {
    label: '03',
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'Flask', 'NestJS'],
    accent: 'var(--cv-cyan)',
  },
  {
    label: '04',
    title: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Supabase', 'FAISS', 'MinIO/S3'],
    accent: 'var(--cv-purple)',
  },
  {
    label: '05',
    title: 'AI / ML',
    skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Groq SDK', 'OpenAI'],
    accent: 'var(--cv-cyan)',
  },
  {
    label: '06',
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'Kafka'],
    accent: 'var(--cv-purple)',
  },
  {
    label: '07',
    title: 'Data Engineering & Analytics',
    skills: ['Apache Spark (PySpark)', 'Apache Kafka', 'ETL Pipelines', 'Azure Databricks', 'Data Warehousing', 'Star Schema'],
    accent: 'var(--cv-cyan)',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Skills = () => {
  return (
    <section id="skills" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-void)' }}>
      {/* Background orb */}
      <div className="orb orb-cyan absolute w-80 h-80 left-[-100px] top-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3">{'// skills & expertise'}</div>
          <h2 className="section-title">
            Tech I <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-cv-muted mt-4 max-w-lg mx-auto text-sm">
            A curated stack built for production-grade, scalable, and intelligent systems.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="cv-card p-6 relative overflow-hidden"
            >
              {/* Category number watermark */}
              <span
                className="absolute top-3 right-5 text-5xl font-black opacity-[0.06] font-mono pointer-events-none"
                style={{ color: cat.accent }}
              >
                {cat.label}
              </span>

              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-5 rounded-full" style={{ background: cat.accent }} />
                <h3 className="font-semibold text-cv-text font-mono text-sm tracking-wider uppercase">
                  {cat.title}
                </h3>
              </div>

              {/* Skill badges */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={item}
                    className="skill-badge"
                    style={{ '--badge-accent': cat.accent }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-cv-muted text-sm font-mono">
            <span className="text-cv-cyan">{'>'}</span> Always learning, always shipping.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;