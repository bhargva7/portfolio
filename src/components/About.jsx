import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSmartphone, FiMapPin, FiUser } from "react-icons/fi";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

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
    <section id="about" className="about-section" ref={ref}>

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
          <h2 className="section-title">About Me</h2>
          <motion.div 
            className="section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: "circOut" }}
          />
        </motion.div>

        <div className="about-grid">
          {/* Professional Summary Card */}
          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.div 
              className="card"
              whileHover={{ y: -10 }}
              style={{ rotateX }}
            >
              <div className="card-glow" />
              <h3 className="card-title">Professional Journey</h3>
              <p className="card-text">
                Started as a UI Designer and evolved into a React.js Developer with over 1 year of
                experience crafting scalable, performant web applications. Specialize in building
                dynamic interfaces with modern tech stacks and seamless API integrations.
              </p>
              <p className="card-text">
                Passionate about creating optimized solutions that balance aesthetics with
                functionality and performance.
              </p>

              <div className="current-focus">
                <h4 className="focus-title">Tech Stack</h4>
                <div className="badge-container">
                  <motion.span 
                    className="badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    React.js
                  </motion.span>
                  <motion.span 
                    className="badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    Tailwind CSS
                  </motion.span>
                  <motion.span 
                    className="badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    Node.js
                  </motion.span>
                  <motion.span 
                    className="badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    UI/UX Design
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Personal Info Card with Side-by-Side Details */}
          <motion.div
            className="about-info"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <motion.div 
              className="card personal-info-card"
              whileHover={{ y: -10 }}
              style={{ rotateX }}
            >
              <div className="card-glow" />
              <h3 className="card-title">Personal Details</h3>

              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon">
                    <FiUser />
                  </div>
                  <div className="info-content">
                    <h4 className="info-label">Full Name</h4>
                    <p className="info-value">Bhargavachary Siddu</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiMail />
                  </div>
                  <div className="info-content">
                    <h4 className="info-label">Email</h4>
                    <p className="info-value">bhargavachary34@gmail.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiSmartphone />
                  </div>
                  <div className="info-content">
                    <h4 className="info-label">Phone</h4>
                    <p className="info-value">+91 8978305167</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiMapPin />
                  </div>
                  <div className="info-content">
                    <h4 className="info-label">Location</h4>
                    <p className="info-value">Mangalagiri,Andhrapradesh, India</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiLinkedin />
                  </div>
                  <div className="info-content">
                    <h4 className="info-label">LinkedIn</h4>
                    <motion.a
                      href="https://www.linkedin.com/in/bhargavachary-siddu-a47996223"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-link"
                      whileHover={{ x: 5 }}
                    >
                      View Profile
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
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

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        /* Personal Info Card with Side-by-Side Layout */
        .personal-info-card {
          height: 100%;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-top: 1rem;
        }

        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .info-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(99, 102, 241, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-light);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .info-content {
          flex: 1;
          min-width: 0;
        }

        .info-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.2rem;
          letter-spacing: 0.5px;
        }

        .info-value, .info-link {
          font-size: 1rem;
          color: var(--text-light);
          word-break: break-word;
        }

        .info-link {
          color: var(--primary-light);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 5rem 1.5rem;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .info-icon {
            width: 36px;
            height: 36px;
            font-size: 0.9rem;
          }

          .info-label {
            font-size: 0.8rem;
          }

          .info-value, .info-link {
            font-size: 0.95rem;
          }
        }

        @media (max-width: 480px) {
          .info-item {
            gap: 0.8rem;
          }

          .info-icon {
            width: 32px;
            height: 32px;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}

export default About;