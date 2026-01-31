import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FiCode, FiLayers, FiDatabase, FiTerminal, FiPenTool, FiGitBranch } from "react-icons/fi";

const skillCategories = [
  {
    title: "Programming Languages & Libraries",
    icon: <FiCode className="skill-icon" />,
    skills: ["JavaScript", "Java"],
    color: "#6366f1"
  },
  {
    title: "Frameworks",
    icon: <FiLayers className="skill-icon" />,
    skills: ["React.js", "Node.js", "Axios"],
    color: "#8b5cf6"
  },
  {
    title: "State Management",
    icon: <FiGitBranch className="skill-icon" />,
    skills: ["Redux", "Context API"],
    color: "#ec4899"
  },
  {
    title: "Tools & Platforms",
    icon: <FiTerminal className="skill-icon" />,
    skills: ["Git", "VS Code", "Figma", "Postman", "Jira", "npm", "Yarn"],
    color: "#10b981"
  },
  {
    title: "Database",
    icon: <FiDatabase className="skill-icon" />,
    skills: ["MongoDb", "Mysql"],
    color: "#f59e0b"
  },
  {
    title: "Design",
    icon: <FiPenTool className="skill-icon" />,
    skills: ["UI/UX Principles", "Web Performance Optimization"],
    color: "#3b82f6"
  },
];

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // 3D parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <section id="skills" className="skills-section" ref={ref}>
      {/* 3D Floating Background Elements */}
      <motion.div 
        className="floating-shape shape-1"
        style={{ y: y1 }}
      />
      <motion.div 
        className="floating-shape shape-2"
        style={{ y: y2 }}
      />
      
      <div className="container">
        <motion.div 
          className="section-heading"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "backOut" }}
        >
          <h2 className="section-title">Technical Skills</h2>
          <motion.div 
            className="section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: "circOut" }}
          />
          <motion.p
            className="section-description"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            My technical toolkit includes a variety of programming languages, frameworks, and tools that I use to build
            modern web applications.
          </motion.p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="skill-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              style={{ rotateX }}
            >
              <div className="skill-card-glow" style={{ backgroundColor: category.color }} />
              <div className="skill-card-content">
                <div className="skill-header">
                  <motion.div 
                    className="skill-icon-container"
                    style={{ color: category.color }}
                    whileHover={{ rotate: 15, scale: 1.1 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="skill-title">{category.title}</h3>
                </div>
                <ul className="skill-list">
                  {category.skills.map((skill) => (
                    <motion.li 
                      key={skill}
                      className="skill-item"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div 
                        className="skill-bullet"
                        style={{ backgroundColor: category.color }}
                      />
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          position: relative;
          padding: 8rem 2rem;
          background: linear-gradient(to bottom, var(--bg-darker), var(--bg-dark));
          color: white;
          overflow: hidden;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .section-heading {
          margin-bottom: 4rem;
          text-align: center;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(90deg, #fff, var(--primary-light));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .section-title-underline {
          height: 4px;
          width: 100px;
          background: linear-gradient(90deg, var(--primary), #a855f7);
          margin: 0 auto 1.5rem;
          border-radius: 2px;
          transform-origin: left;
        }

        .section-description {
          max-width: 700px;
          margin: 0 auto;
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--text-muted);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .skill-card {
          position: relative;
          background: rgba(15, 23, 42, 0.6);
          border-radius: 1rem;
          padding: 2rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
          overflow: hidden;
          z-index: 1;
        }

        .skill-card-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--primary);
          filter: blur(50px);
          opacity: 0.1;
          z-index: -1;
          transition: all 0.5s ease;
        }

        .skill-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .skill-icon-container {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          transition: all 0.3s ease;
        }

        .skill-title {
          font-size: 1.3rem;
          font-weight: 600;
          color: white;
        }

        .skill-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 1rem;
          color: var(--text-light);
          transition: all 0.3s ease;
        }

        .skill-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .floating-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.3;
          z-index: 1;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          background: var(--primary);
          top: 10%;
          left: 5%;
        }

        .shape-2 {
          width: 400px;
          height: 400px;
          background: #a855f7;
          bottom: 10%;
          right: 5%;
        }

        @media (max-width: 768px) {
          .skills-section {
            padding: 5rem 1.5rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .shape-1, .shape-2 {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .skill-card {
            padding: 1.5rem;
          }

          .skill-icon-container {
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }

          .skill-title {
            font-size: 1.1rem;
          }

          .skill-item {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
}

export default Skills;