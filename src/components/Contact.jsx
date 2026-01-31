import { useState, useEffect } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin } from "react-icons/fi";
import emailjs from "emailjs-com"; 

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    const section = document.getElementById("contact");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.subject.trim() !== "" &&
      formData.message.trim() !== ""
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    setIsSubmitting(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      const result = await emailjs.send(
        "service_t11juo3",       // ✅ Your EmailJS service ID
        "template_z5esoak",      // ✅ Your EmailJS template ID
        templateParams,
        "9gdsJ44jaK9Bts_Zd"      // ✅ Your EmailJS public key
      );

      console.log("Email sent successfully:", result.status, result.text);

      alert("Thank you for your message! I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      alert("There was an error sending your message. Please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className={`section-heading ${isVisible ? "animate-fade-in" : ""}`}>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-title-underline"></div>
          <p className="section-description">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
        </div>

        <div className="contact-grid">
          <div className={`contact-info ${isVisible ? "animate-fade-in-delay-1" : ""}`}>
            <div className="contact-card">
              <h3 className="contact-card-title">Contact Information</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon-container">
                    <FiMail className="contact-icon" />
                  </div>
                  <div>
                    <h4 className="contact-label">Email</h4>
                    <a href="mailto:bhargavachary34@gmail.com" className="contact-value">
                      bhargavachary34@gmail.com
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon-container">
                    <FiPhone className="contact-icon" />
                  </div>
                  <div>
                    <h4 className="contact-label">Phone</h4>
                    <a href="tel:+918978305167" className="contact-value">
                      +91 8978305167
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon-container">
                    <FiMapPin className="contact-icon" />
                  </div>
                  <div>
                    <h4 className="contact-label">Location</h4>
                    <p className="contact-value">Mangalagiri,Andhrapradesh, India</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon-container">
                    <FiLinkedin className="contact-icon" />
                  </div>
                  <div>
                    <h4 className="contact-label">LinkedIn</h4>
                    <a
                      href="https://www.linkedin.com/in/bhargavachary-siddu-a47996223"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-value"
                    >
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`contact-form-container ${isVisible ? "animate-fade-in-delay-2" : ""}`}>
            <div className="contact-card">
              <h3 className="contact-card-title">Send Me a Message</h3>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      className="form-input"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    rows={5}
                    className="form-textarea"
                    required
                  />
                </div>
                <button type="submit" disabled={isSubmitting} className="submit-button">
                  {isSubmitting ? (
                    <span className="button-content">
                      <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle
                          className="spinner-track"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="spinner-path"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="button-content">
                      <FiSend className="button-icon" />
                      Send Message
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
