import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    title: "React.js Developer",
    company: "Viraj Technologies",
    period: "June 2024 - Present",
    responsibilities: [
      "Developed scalable web applications in collaboration with a multidisciplinary team.",
      "Designed, developed, and maintained dynamic websites using React.js, Tailwind CSS, and Bootstrap.",
      "Implemented API integrations using Axios for efficient data management.",
      "Optimized web performance for enhanced user experience and engagement.",
      "Delivered responsive designs aligned with client requirements and business objectives.",
    ],
    skills: ["React.js", "Tailwind CSS", "Bootstrap", "Axios", "API Integration"],
    color: "#6366f1"
  },
  {
    title: "IT Intern",
    company: "Metrolabs Services Private Limited",
    period: "2-Month Internship",
    responsibilities: [
      "Learned and worked with HTML, CSS, Bootstrap, and React.js.",
      "Assisted in designing and developing user-friendly web interfaces.",
      "Gained experience in front-end development best practices and UI/UX principles.",
    ],
    skills: ["HTML", "CSS", "Bootstrap", "React.js", "UI/UX"],
    color: "#8b5cf6"
  },
];

function Experience() {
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
    <section id="experience" className="experience-section" ref={ref}>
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
          <h2 className="section-title">Work Experience</h2>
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
            My professional journey in web development and design.
          </motion.p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              style={{ rotateX }}
            >
              <div className="experience-card-glow" style={{ backgroundColor: exp.color }} />
              <div className="experience-card-content">
                <motion.div 
                  className="experience-icon"
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  style={{ color: exp.color }}
                >
                  <FiBriefcase className="icon" />
                </motion.div>

                <div className="experience-details">
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-title">{exp.title}</h3>
                      <p className="experience-company">{exp.company}</p>
                    </div>
                    <motion.div 
                      className="experience-period"
                      whileHover={{ x: 5 }}
                    >
                      <FiCalendar className="period-icon" />
                      <span>{exp.period}</span>
                    </motion.div>
                  </div>

                  <ul className="experience-responsibilities">
                    {exp.responsibilities.map((resp, i) => (
                      <motion.li 
                        key={i}
                        className="responsibility-item"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <span className="bullet" style={{ color: exp.color }}>•</span>
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="experience-skills">
                    {exp.skills.map((skill) => (
                      <motion.span 
                        key={skill}
                        className="skill-badge"
                        whileHover={{ scale: 1.05, y: -2 }}
                        style={{ backgroundColor: exp.color }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;