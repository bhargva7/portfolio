import { useEffect, useState } from "react";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const roles = [
    { text: "React js Developer", color: "#8b5cf6" },
    { text: "UI Designer", color: "#63f16f69" },
    { text: "Frontend Developer", color: "#ec4899" }
  ];

  // Typing effect
  useEffect(() => {
    let timeout;
    const currentRole = roles[currentTextIndex];
    const currentText = currentRole.text;
    const isComplete = displayText === currentText;
    const isEmpty = displayText === "";

    if (!isDeleting && !isVisible) {
      setIsVisible(true);
    }

    if (isComplete && isVisible) {
      timeout = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => setIsDeleting(true), 300);
      }, 2000);
    } else if (isEmpty && isDeleting) {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % roles.length);
      setIsVisible(false);
    } else {
      const typingSpeed = isDeleting ? 30 : 80 + Math.random() * 30;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentText.substring(0, displayText.length - 1)
            : currentText.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentTextIndex, isDeleting, isVisible, roles]);

  return (
    <section id="home" className="hero-section">
      <div className="gradient-bg" />

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-heading">
            <h1 className="hero-title">
              <span>Hi, I'm </span>
              <span className="text-gradient">Bhargavachary </span>
            </h1>
            
            <h2 className="hero-subtitle">
              {isVisible && (
                <>
                  <span 
                    className="typing-text"
                    style={{ color: roles[currentTextIndex].color }}
                  >
                    {displayText}
                  </span>
                  <span 
                    className="cursor"
                    style={{ backgroundColor: roles[currentTextIndex].color }}
                  />
                </>
              )}
            </h2>
          </div>

          <p className="hero-description">
            I craft immersive digital experiences with cutting-edge web technologies.
            Specializing in React ecosystems, performance optimization, and
            pixel-perfect UI implementations.
          </p>

          <div className="hero-buttons">
            <a
              href="#contact"
              className="button primary"
              style={{ 
                background: roles[currentTextIndex].color,
                boxShadow: `0 4px 20px -5px ${roles[currentTextIndex].color}80`
              }}
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="button secondary"
            >
              View Projects
            </a>
          </div>

          <div className="hero-social">
            {[
              { icon: <FiLinkedin />, href: "https://linkedin.com" },
              { icon: <FiMail />, href: "mailto:example@email.com" },
              { icon: <FiGithub />, href: "https://github.com" }
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

    

      <style jsx global>{`
        :root {
          --primary: #6366f1;
          --primary-light: #818cf8;
          --text-light: rgba(255, 255, 255, 0.9);
          --text-muted: rgba(255, 255, 255, 0.6);
          --bg-dark: #0f172a;
          --bg-darker: #020617;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
      `}</style>

      <style jsx>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          background: var(--bg-darker);
          color: white;
          padding: 2rem;
          display: flex;
          align-items: center;
        }

        .gradient-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            circle at 30% 50%,
            rgba(99, 102, 241, 0.15) 0%,
            rgba(15, 23, 42, 0) 70%
          );
          z-index: -1;
        }

        .hero-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          max-width: 600px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 0.5rem;
        }

        .text-gradient {
          background: linear-gradient(90deg, var(--primary), #a855f7);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
        }

        .hero-subtitle {
          font-size: 1.5rem;
          font-weight: 400;
          color: var(--text-muted);
          min-height: 2.5rem;
          // display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .typing-text {
          position: relative;
          display: inline-block;
          font-weight: 500;
        }

        .cursor {
          display: inline-block;
          width: 3px;
          height: 1.5rem;
          margin-left: 0.25rem;
          vertical-align: middle;
        }

        .hero-description {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--text-muted);
          max-width: 90%;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
          flex-wrap: wrap;
        }

        .button {
          padding: 0.8rem 1.8rem;
          border-radius: 0.5rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
          cursor: pointer;
          font-size: 1rem;
          border: none;
        }

        .primary {
          color: white;
        }

        .secondary {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .secondary:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .hero-social {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 1.2rem;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.1);
          text-decoration: none;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
        }

        .scroll-button {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          border: none;
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 1.5rem;
          }

          .hero-content {
            align-items: center;
          }

          .hero-description {
            max-width: 100%;
            text-align: center;
          }

          .hero-buttons {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.2rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .button {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;