import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Real-Time Chat Application',
    description: 'Enterprise-grade real-time messaging system supporting 1:1 and group chats with 100+ active users. Sub-200ms latency with distributed WebSocket architecture.',
    techStack: ['Spring Boot', 'React', 'WebSocket', 'Redis', 'PostgreSQL', 'Docker', 'Kafka'],
    features: [
      'WebSocket communication with message delivery receipts & typing indicators',
      'Redis Pub/Sub for horizontal scaling across multiple server instances',
      'JWT authentication, PostgreSQL persistence, MinIO for media storage',
      'Containerized with Docker on AWS with load balancing',
    ],
    github: 'https://github.com/abrarwarunkar/Real-Time-Chat-Application',
    live: 'https://github.com/abrarwarunkar/Real-Time-Chat-Application',
    accent: 'var(--cv-cyan)',
    tag: 'Full Stack',
  },
  {
    id: 2,
    title: 'SecureBank — Banking System',
    description: 'Production-grade full-stack banking application with ACID-compliant transactions, pessimistic locking, and zero data corruption for concurrent operations.',
    techStack: ['Spring Boot', 'PostgreSQL', 'React', 'Spring Security', 'Docker', 'JUnit'],
    features: [
      'ACID-compliant transactions with pessimistic locking for concurrency',
      'JWT auth, RBAC (User/Admin), BCrypt encryption, complete audit logging',
      'Daily limits, minimum balance validation, fraud detection algorithms',
      'React admin dashboard with real-time analytics and audit trail',
    ],
    github: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System',
    live: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System',
    accent: 'var(--cv-purple)',
    tag: 'Backend',
  },
  {
    id: 3,
    title: 'WhatsApp Order Management API',
    description: 'Event-driven enterprise API handling 1000+ concurrent WhatsApp orders with sub-200ms response time using async processing and Elasticsearch.',
    techStack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Elasticsearch', 'Docker'],
    features: [
      'Async order processing with BullMQ for high-throughput e-commerce ops',
      'Elasticsearch fuzzy search improving relevance by 40%, latency by 50%',
      'Redis caching (5-min TTL), real-time inventory management',
      'CI/CD with GitHub Actions for AWS ECS deployments',
    ],
    github: 'https://github.com/abrarwarunkar/WhatsApp-Order-Management-API',
    live: 'https://github.com/abrarwarunkar/WhatsApp-Order-Management-API',
    accent: 'var(--cv-cyan)',
    tag: 'API',
  },
  {
    id: 4,
    title: 'RAG-Chatbot',
    description: 'AI-Powered Document Retrieval Chatbot with advanced semantic search using FAISS vector indexing and real-time Groq SDK responses.',
    techStack: ['Python', 'FastAPI', 'React', 'FAISS', 'Supabase', 'Groq SDK', 'Docker'],
    features: [
      'Retrieval-Augmented Generation with FAISS vector search',
      'Document processing and semantic indexing pipeline',
      'Real-time AI responses using Groq SDK',
      'Scalable FastAPI backend with Supabase storage',
    ],
    github: 'https://github.com/abrarwarunkar/RAG-Chatbot-',
    live: 'https://rag-chatbot-client-seven.vercel.app/',
    accent: 'var(--cv-purple)',
    tag: 'AI/ML',
  },
  {
    id: 5,
    title: 'Finquora — AI Finance Platform',
    description: 'AI-Based Financial Assistant & Stock Prediction Platform with ML-powered forecasting, real-time market data, and intelligent advisory powered by Google Gemini.',
    techStack: ['Python', 'Streamlit', 'yFinance', 'Scikit-learn', 'Plotly', 'Google Gemini'],
    features: [
      'AI-powered stock price prediction using ML models',
      'Interactive financial data visualization with Plotly',
      'Real-time market data integration via yFinance API',
      'Intelligent financial assistant powered by Google Gemini',
    ],
    github: 'https://github.com/abrarwarunkar/Finquora.ai',
    live: 'https://finquora-ai.streamlit.app/',
    accent: 'var(--cv-cyan)',
    tag: 'AI/ML',
  },
  {
    id: 6,
    title: 'SecureBank – Digital Banking System',
    description: 'Production-grade banking backend with ACID-compliant transactions, concurrent access handling, and full security compliance for Tier 1 banking client requirements.',
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'JUnit', 'Docker', 'JWT', 'RBAC', 'BCrypt'],
    features: [
      'Architected ACID-compliant transactions with concurrent access handling and scalable design patterns',
      'JWT authentication, Role-Based Access Control (RBAC), BCrypt encryption and full audit compliance',
      'JUnit test suites achieving 90% business logic coverage via TDD — concurrent transfers, balance validation, pessimistic locking',
      'CI/CD pipelines with Docker containerization and DevSecOps automated vulnerability scanning',
    ],
    github: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System',
    live: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System',
    accent: 'var(--cv-purple)',
    tag: 'Backend',
  },
  {
    id: 7,
    title: 'Real-Time Sales & Customer Analytics Platform',
    description: 'End-to-end analytics solution processing 10,000+ events/hour using Spring Boot microservices, PySpark ETL on Azure Databricks, and a star schema data warehouse for BI reporting.',
    techStack: ['Java', 'Spring Boot', 'PySpark', 'Apache Kafka', 'Azure Databricks', 'SQL', 'Docker'],
    features: [
      'Processes 10,000+ events/hour with Spring Boot microservices across the full product lifecycle (Agile/Scrum)',
      'PySpark ETL pipelines on Azure Databricks with TDD — 100% data integrity and 85% test coverage',
      'Star schema data warehouse for BI reporting on revenue trends, customer retention and product analytics',
      'Automated CI/CD workflows and integration testing reducing production deployment cycles by 40%',
    ],
    github: 'https://github.com/abrarwarunkar/Real-Time-Sales-Customer-Analytics-Platform',
    live: 'https://github.com/abrarwarunkar/Real-Time-Sales-Customer-Analytics-Platform',
    accent: 'var(--cv-cyan)',
    tag: 'Data Eng',
  },
];

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="cv-card p-6 flex flex-col h-full relative overflow-hidden group"
    >
      {/* Accent top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Card header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded border mb-2 inline-block"
            style={{ color: project.accent, borderColor: `${project.accent}40`, background: `${project.accent}10` }}
          >
            {project.tag}
          </span>
          <h3 className="text-cv-text font-semibold text-lg leading-tight">{project.title}</h3>
        </div>
        <div className="flex gap-2 ml-4 shrink-0">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, color: project.accent }}
            className="text-cv-muted hover:text-cv-cyan transition-colors p-1.5"
            aria-label="GitHub"
          >
            <FaGithub size={16} />
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            className="text-cv-muted hover:text-cv-purple transition-colors p-1.5"
            aria-label="Live Demo"
          >
            <FaExternalLinkAlt size={14} />
          </motion.a>
        </div>
      </div>

      <p className="text-cv-muted text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded font-mono"
            style={{ background: 'var(--cv-card-highest)', color: 'var(--cv-muted)' }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Expand features */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1 text-xs font-mono mt-auto text-cv-muted hover:text-cv-cyan transition-colors"
      >
        {expanded ? <FaChevronUp size={10} /> : <FaChevronDown size={10} />}
        {expanded ? 'Hide details' : 'View key features'}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-1.5 overflow-hidden"
          >
            {project.features.map((feat, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-cv-muted">
                <span style={{ color: project.accent }} className="mt-0.5 shrink-0">▸</span>
                {feat}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative section-padding overflow-hidden" style={{ background: 'var(--cv-surface)' }}>
      <div className="orb orb-purple absolute w-96 h-96 right-[-120px] top-20" />
      <div className="glow-divider absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3">{'// featured projects'}</div>
          <h2 className="section-title">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-cv-muted mt-4 max-w-lg mx-auto text-sm">
            Production-grade systems spanning real-time communication, AI/ML, fintech, and cloud-native APIs.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/abrarwarunkar"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ghost inline-flex items-center gap-2 text-sm"
          >
            <FaGithub size={14} /> View All on GitHub
          </motion.a>
        </motion.div>
      </div>
      <div className="glow-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
};

export default Projects;