import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-logo-container">
            <a href="/" className="footer-logo">
              Bhargavachary
            </a>
            <p className="footer-tagline">React.js Developer</p>
          </div>

         

          <div className="footer-social">
            <a
              href="https://www.linkedin.com/in/bhargavachary-siddu-a47996223"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <a 
              href="mailto:bhargavachary34@gmail.com" 
              className="footer-social-link" 
              aria-label="Email"
            >
              <FiMail size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </a>
          </div>

          <div className="footer-copyright">
            © {currentYear} Bhargavachary Siddu. All rights reserved.
          </div>
        </div>

        {/* Scroll to top button */}
        <button 
          onClick={scrollToTop} 
          className="scroll-to-top"
          aria-label="Scroll to top"
        >
          <FiArrowUp size={24} />
        </button>
      </div>

      {/* CSS styles */}
      <style jsx>{`
        .footer {
          background-color: #1a1a1a;
          color: #f5f5f5;
          padding: 4rem 0 2rem;
          position: relative;
        }
        
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }
        
        .footer-logo-container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .footer-logo {
          font-size: 1.8rem;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-logo:hover {
          color: #4f46e5;
        }
        
        .footer-tagline {
          font-size: 1rem;
          color: #a1a1aa;
        }
        
        .footer-links {
          display: flex;
          gap: 1.5rem;
        }
        
        .footer-link {
          color: #e5e7eb;
          text-decoration: none;
          transition: color 0.3s ease;
          font-size: 1rem;
        }
        
        .footer-link:hover {
          color: #4f46e5;
        }
        
        .footer-social {
          display: flex;
          gap: 1.5rem;
        }
        
        .footer-social-link {
          color: #e5e7eb;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.1);
        }
        
        .footer-social-link:hover {
          color: #ffffff;
          background-color: #4f46e5;
          transform: translateY(-3px);
        }
        
        .footer-copyright {
          font-size: 0.875rem;
          color: #a1a1aa;
          margin-top: 1rem;
        }
        
        .scroll-to-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: #4f46e5;
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          z-index: 100;
        }
        
        .scroll-to-top:hover {
          transform: translateY(-5px) scale(1.05);
          background: #4338ca;
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
        
        @media (min-width: 768px) {
          .footer-content {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
          
          .footer-links {
            order: 2;
          }
          
          .footer-social {
            order: 3;
          }
          
          .footer-copyright {
            position: absolute;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            margin-top: 0;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;