import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript'],
      color: 'neon-blue'
    },
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'Tailwind', 'React', 'Next.js', 'Material-UI', 'Chart.js'],
      color: 'neon-green'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'Flask', 'Spring Boot', 'FastAPI'],
      color: 'neon-blue'
    },
    {
      title: 'Databases/Storage',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Supabase', 'FAISS', 'MinIO/S3'],
      color: 'neon-green'
    },
    {
      title: 'AI/ML',
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Matplotlib'],
      color: 'neon-blue'
    },
    {
      title: 'Cloud/DevOps',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Kafka'],
      color: 'neon-green'
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'Maven', 'Vite', 'Streamlit', 'JWT'],
      color: 'neon-blue'
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Technical <span className="text-neon-blue">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Technologies I work with</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-neon-blue/50 transition-all duration-300"
            >
              <h3 className={`text-xl font-semibold mb-4 text-${category.color}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="bg-dark-bg px-3 py-1 rounded-full text-sm text-gray-300 border border-dark-border hover:border-neon-blue/50 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;