import "../styles/contact.css";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Show popup
    setShowPopup(true);

    // ✅ Reset form
    e.target.reset();

    // ✅ Auto close popup
    setTimeout(() => {
      setShowPopup(false);
    }, 2500);
  };

  return (
    <div className="contact-page">

      {/* HEADER */}
      <div className="contact-header center">
        <h1 className="contact-title">
          Let's build something <span>impactful</span> together.
        </h1>

        <p className="contact-desc">
          Have a project in mind? Let's work together! <br />
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
        </p>
      </div>

      {/* GRID */}
      <div className="contact-container">

        {/* LEFT FORM */}
        <form className="contact-form card" onSubmit={handleSubmit}>
          <h2>Inquiry Form</h2>

          <div className="form-row">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
          </div>

          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" required></textarea>

          <button type="submit" className="send-btn">
            Send Message ✈️
          </button>
        </form>

        {/* RIGHT SIDE */}
        <div className="contact-info">

          <div className="info-box">
            <h3>Contact Information</h3>
            <p><strong>Email:</strong> jithara456@gmail.com</p>
            <p><strong>Location:</strong> Sri Lanka (Remote)</p>
          </div>

          <div className="info-box">
            <h3>Connect with Me</h3>

            <div className="social-buttons">
              <a href="mailto:jithara456@gmail.com" className="icon-btn email">
                <FaEnvelope />
              </a>

              <a
                href="https://www.linkedin.com/in/jithara-siriwardana-029897246/"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn linkedin"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/Jithara14"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn github"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          <div className="availability">
            <h4>Availability</h4>
            <p>Open to internships and permanent job roles.</p>
          </div>
        </div>

      </div>

      {/* ✅ SUCCESS POPUP (INLINE STYLE) */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
              padding: "30px 40px",
              borderRadius: "16px",
              textAlign: "center",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
              minWidth: "280px",
              animation: "scaleUp 0.3s ease",
            }}
          >
            <h3
              style={{
                color: "#34d399",
                marginBottom: "10px",
                fontSize: "20px",
              }}
            >
              ✅ Message Sent!
            </h3>

            <p
              style={{
                color: "#555",
                fontSize: "14px",
              }}
            >
              Thanks for reaching out. I’ll get back to you soon.
            </p>
          </div>
        </div>
      )}

      {/* BOTTOM */}
      <div className="contact-bottom">
        <div>
          <h4>Project Timeline</h4>
          <p>1–2 weeks (small) / 4–6 weeks (ML systems)</p>
        </div>

        <div>
          <h4>Work Mode</h4>
          <p>Remote & flexible collaboration</p>
        </div>

        <div>
          <h4>Tech Stack</h4>
          <p>Python • React • FastAPI • TensorFlow</p>
        </div>
      </div>

    </div>
  );
}