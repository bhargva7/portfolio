import { useState, useEffect } from "react"
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

function Header({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-container">
        <a href="/" className="logo">
          Bhargavachary
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
                 </nav>

        {/* Mobile Navigation Toggle */}
        <div className="mobile-nav-toggle">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            aria-label="Toggle theme"
            style={{
              color: theme === "light" ? "#000" : "#fff" // Toggle button color for mobile as well
            }}
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>
          <button 
            onClick={toggleMenu} 
            className="menu-button" 
            aria-label="Toggle menu"
            style={{
              color: theme === "light" ? "#000" : "#fff", // Close button color based on theme
            }}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="mobile-menu"
          style={{
            backgroundColor: theme === "light" ? "#fff" : "#333",  // Light or Dark background based on theme
            padding: "15px 0",                                     // Add padding to the mobile navbar
            position: "absolute",                                  // Make sure it stays on top
            top: "0",
            left: "0",
            width: "60%",
            zIndex: "100",                                         // Ensure it stays on top of other content
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",             // Optional: Add a shadow for the navbar
          }}
        >
          <nav className="container mobile-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: "block",                  
                  padding: "10px 20px",             
                  color: theme === "light" ? "#000" : "#fff",  
                  textDecoration: "none",           
                  fontSize: "1.2rem",               
                  transition: "background-color 0.3s ease",     
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
