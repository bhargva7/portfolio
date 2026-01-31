  import { useState, useEffect } from "react"
  import { FiAward, FiCalendar } from "react-icons/fi"

  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Jawaharlal Nehru Technological University, Kakinada",
      year: "2023",
    },
    {
      degree: "Bachelor of Science (Computer Science)",
      institution: "Acharya Nagarjuna University",
      year: "2021",
    },
  ]

  function Education() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        },
        { threshold: 0.1 },
      )

      const section = document.getElementById("education")
      if (section) observer.observe(section)

      return () => {
        if (section) observer.unobserve(section)
      }
    }, [])

    return (
      <section id="education" className="education-section">
        <div className="container">
          <div className={`section-heading ${isVisible ? "animate-fade-in" : ""}`}>
            <h2 className="section-title">Education</h2>
            <div className="section-title-underline"></div>
            <p className="section-description">My academic background and qualifications.</p>
          </div>

          <div className="education-container">
            {education.map((edu, index) => (
              <div key={index} className={`education-card ${isVisible ? `animate-fade-in-delay-${index}` : ""}`}>
                <div className="education-card-content">
                  <div className="education-icon">
                    <FiAward className="icon" />
                  </div>

                  <div className="education-details">
                    <div className="education-header">
                      <h3 className="education-degree">{edu.degree}</h3>
                      <div className="education-year">
                        <FiCalendar className="year-icon" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                    <p className="education-institution">{edu.institution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`achievements-card ${isVisible ? "animate-fade-in-delay-2" : ""}`}>
            <h3 className="achievements-title">Achievements</h3>
            <ul className="achievements-list">
              <li className="achievement-item">
                <span className="bullet">•</span>
                <span>Successfully developed and deployed three commercial projects, improving business efficiency.</span>
              </li>
              <li className="achievement-item">
                <span className="bullet">•</span>
                <span>Optimized website performance, increasing user engagement by 20%.</span>
              </li>
              <li className="achievement-item">
                <span className="bullet">•</span>
                <span>Recognized for delivering pixel-perfect, responsive designs.</span>
              </li>
              <li className="achievement-item">
                <span className="bullet">•</span>
                <span>Proficiently integrated REST APIs using Axios for streamlined data management.</span>
              </li>
              <li className="achievement-item">
                <span className="bullet">•</span>
                <span>Awarded for meeting strict project deadlines and implementing best UI/UX practices.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  export default Education
