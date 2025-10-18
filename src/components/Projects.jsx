import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Real-Time Chat Application',
      description: 'Enterprise-grade real-time messaging system supporting 1:1 and group chats with 100+ active users',
      techStack: ['Java Spring Boot', 'PostgreSQL', 'Redis', 'WebSocket', 'React.js', 'Docker', 'Kubernetes', 'Apache Kafka'],
      features: [
        'Built enterprise-grade real-time messaging system supporting 1:1 and group chats with 100+ active users, implementing WebSocket communication, message delivery receipts, typing indicators, and complete message history persistence',
        'Designed scalable RESTful APIs using Spring Boot with JWT authentication, PostgreSQL for data persistence, Redis for caching user sessions and presence tracking, and MinIO for secure media file storage',
        'Implemented Redis Pub/Sub pattern for horizontal scaling across multiple server instances, ensuring consistent real-time message delivery and presence updates in distributed environment',
        'Containerized microservices with Docker and deployed on AWS with load balancing, achieving sub-200ms message delivery latency during testing with 50+ concurrent connections across multiple instances'
      ],
      github: 'https://github.com/abrarwarunkar/Real-Time-Chat-Application',
      live: 'https://github.com/abrarwarunkar/Real-Time-Chat-Application'
    },
    {
      title: 'SecureBank - Banking Transaction System',
      description: 'Production-grade full-stack banking application with ACID-compliant transactions and comprehensive security',
      techStack: ['Java Spring Boot', 'PostgreSQL', 'React.js', 'Spring Security', 'Docker', 'JUnit'],
      features: [
        'Architected production-grade full-stack banking application with ACID-compliant transactions, implementing pessimistic locking for concurrent operations and ensuring zero data corruption during simultaneous account access',
        'Built comprehensive security layer with JWT authentication, role-based access control (User/Admin), BCrypt password encryption, and complete audit logging for compliance and transaction tracking',
        'Developed business logic for daily transaction limits, minimum balance validation, transaction fee calculations, and fraud detection algorithms, processing real-time deposits, withdrawals, and inter-account transfers',
        'Created React-based admin dashboard with real-time monitoring, user management, transaction analytics, and complete audit trail visualization, containerized with Docker for deployment scalability'
      ],
      github: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System',
      live: 'https://github.com/abrarwarunkar/SecureBank---Complete-Banking-Transaction-System'
    },
    {
      title: 'WhatsApp Order Management API',
      description: 'Event-driven enterprise API handling 1000+ concurrent WhatsApp orders with sub-200ms response time',
      techStack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Elasticsearch', 'JWT', 'Docker'],
      features: [
        'Architected event-driven enterprise API handling 1000+ concurrent WhatsApp orders with sub-200ms response time, implementing async order processing with BullMQ for high-throughput e-commerce operations',
        'Developed product discovery system with Elasticsearch fuzzy search, category filtering, and price range queries, improving search relevance by 40% and reducing query latency by 50%',
        'Implemented secure authentication with JWT tokens, bcrypt password hashing, role-based access control, and comprehensive input validation with DTO-based request sanitization',
        'Built scalable microservices with Redis caching (5-min TTL), real-time inventory management, analytics dashboard, and CI/CD deployment pipelines with GitHub Actions for AWS ECS'
      ],
      github: 'https://github.com/abrarwarunkar/WhatsApp-Order-Management-API',
      live: 'https://github.com/abrarwarunkar/WhatsApp-Order-Management-API'
    },
    {
      title: 'RAG-Chatbot',
      description: 'AI-Powered Document Retrieval Chatbot with advanced semantic search',
      techStack: ['Python', 'FastAPI', 'React.js', 'Node.js', 'FAISS', 'PostgreSQL', 'Supabase', 'Docker', 'JavaScript', 'Groq SDK'],
      features: [
        'Retrieval-Augmented Generation with FAISS vector search',
        'Document processing and semantic indexing',
        'Real-time AI responses using Groq SDK',
        'Scalable backend with FastAPI and Supabase',
        'Interactive React frontend with TypeScript'
      ],
      github: 'https://github.com/abrarwarunkar/RAG-Chatbot-',
      live: 'https://rag-chatbot-client-seven.vercel.app/'
    },
    {
      title: 'Finquora',
      description: 'AI-Based Financial Assistant & Stock Prediction Platform',
      techStack: ['Python', 'Streamlit', 'yFinance API', 'Machine Learning (scikit-learn)', 'Plotly', 'Google Gemini'],
      features: [
        'AI-powered stock price prediction using ML models',
        'Interactive financial data visualization with Plotly',
        'Real-time market data integration via yFinance API',
        'Intelligent financial assistant powered by Google Gemini',
        'Streamlit-based responsive web interface'
      ],
      github: 'https://github.com/abrarwarunkar/Finquora.ai',
      live: 'https://finquora-ai.streamlit.app/'
    }
  ];

  return (
    <section id="projects" className="section-padding bg-dark-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-neon-blue">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Some of my recent work</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-bg border border-dark-border rounded-lg p-6 hover:border-neon-blue/50 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-neon-blue">
                {project.title}
              </h3>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-neon-green mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-dark-card px-2 py-1 rounded text-xs text-gray-300 border border-dark-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-neon-green mb-2">Key Features:</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-neon-blue mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 bg-dark-card border border-dark-border px-4 py-2 rounded-lg hover:border-neon-blue transition-colors text-sm"
                >
                  <FaGithub /> GitHub
                </motion.a>
                
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 bg-neon-blue text-black px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm font-semibold"
                >
                  <FaExternalLinkAlt /> Live Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;