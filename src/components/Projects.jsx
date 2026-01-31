import { useState, useEffect } from "react"
import { FiExternalLink, FiGithub } from "react-icons/fi"

const projects = [
  {
    title: "Viraj Company",
    description:
      "A professional business website showcasing Viraj Company's services and products. Built with modern web technologies for optimal performance and user experience.",
    image: "/assets/company.png",
    skills: ["React.js", "Tailwind CSS", "Responsive Design"],
    demoLink: "https://virajcompany.netlify.app/",
    codeLink: "#",
  },
  {
    title: "Vijay Digitals",
    description:
      "Electronics E-commerce Website with responsive frontend using React.js and Tailwind CSS. Integrated Axios for API data fetching and real-time updates.",
    image: "/assets/Vijay Digital .png",
    skills: ["React.js", "Tailwind CSS", "Axios", "API Integration"],
    demoLink: "https://vijaydigitals.netlify.app/",
    codeLink: "#",
  },
  {
    title: "Hawking's Edu",
    description:
      "An educational platform website providing learning resources and courses. Features a clean, professional design with responsive layout for optimal viewing across all devices.",
    image: "/assets/hawkingsedu.png",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demoLink: "https://www.hawkingsedu.com/",
    codeLink: "#",
  },
  {
    title: "Vivekananda School Website",
    description:
      "School website using HTML, CSS, and Bootstrap with dedicated pages for courses, faculty, and admissions. Ensured accessibility and responsive design for all devices.",
    image: "/assets/SRI VIVEKANANDA VIDYALAYAM .png",
    skills: ["HTML", "CSS", "Bootstrap", "Accessibility"],
    demoLink: "https://www.svehighschool.com/",
    codeLink: "#",
  },
  {
    title: "Sri Durga Devasena Tours & Travels",
    description:
      "A responsive travel booking website offering information on tour packages, services, and contact options. Built with HTML, CSS, and Bootstrap for a clean and accessible user experience.",
    image: "/assets/Sri Durga Devasena Tours & Travels -.png",
    skills: ["HTML", "CSS", "Bootstrap", "Responsive Design"],
    demoLink: "https://sridurgadevasena.com/",
    codeLink: "#",
  },
  {
    title: "Kodela Groups",
    description:
      "Corporate website for Kodela Groups showcasing their business verticals and services. Designed with a professional layout using HTML, CSS, and Bootstrap for responsiveness.",
    image: "/assets/Kodela Group .png",
    skills: ["HTML", "CSS", "Bootstrap", "Responsive Design"],
    demoLink: "https://www.kodelagroup.com/",
    codeLink: "#",
  },
  {
    title: "Bhanu Hospital",
    description:
      "Professional healthcare website for Bhanu Hospital specializing in pulmonology and critical care services. Features comprehensive medical information, doctor profiles, and appointment booking system with responsive design.",
    image: "/assets/Bhanu Hospital .png",
    skills: ["HTML", "CSS", "Bootstrap", "Responsive Design"],
    demoLink: "https://bhanuhospital.com/index.php",
    codeLink: "#",
  },
  {
    title: "Ora Apps",
    description:
      "A modern web application platform built with HTML, CSS, and Bootstrap. Features responsive design and intuitive user interface for optimal user experience across all devices.",
    image: "/assets/oraapp.png",
    skills: ["HTML", "CSS", "Bootstrap", "Responsive Design"],
    demoLink: "https://www.oraapps.com/",
    codeLink: "#",
  },
]

function Projects() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000) 

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="loading-spinner">
        <p>Loading Projects...</p>
      </div>
    )
  }

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">Projects</h2>
          <div className="section-title-underline"></div>
          <p className="section-description">A showcase of my recent web development projects.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={project.title} className={`project-card`}>
              <div className="project-image-container">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="project-image"
                  onError={(e) => {
                    e.target.src = ""
                  }}
                />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-skills">
                  {project.skills.map((skill) => (
                    <span key={skill} className="project-skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FiExternalLink className="project-link-icon" />
                  Demo
                </a>
                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FiGithub className="project-link-icon" />
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects