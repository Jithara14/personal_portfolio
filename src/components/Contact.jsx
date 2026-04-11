import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/contact.css";

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">

        {/* TOP TEXT */}
        <div className="contact-header">
          <span className="badge">Contact Me</span>

          <h1>
            Let's build something <span>impactful</span> together.
          </h1>

          <p>
            Whether you're looking to discuss a data project, hire a passionate intern,
            or just say hi—my inbox is always open.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="contact-container">

          {/* LEFT - FORM */}
          <div className="contact-form card">

            <h2>Inquiry Form</h2>
            <p className="form-subtext">
              Fill out the details below and I'll get back to you soon.
            </p>

            <div className="form-row">
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email Address" />
            </div>

            <input type="text" placeholder="Subject" />

            <textarea placeholder="Your Message"></textarea>

            <button className="send-btn">
              Send Message ✈️
            </button>

            <p className="note">
              By submitting this form, you agree to our privacy policy.
            </p>
          </div>

          {/* RIGHT - INFO */}
          <div className="contact-info">

            <div className="info-box">
              <h3>Contact Information</h3>

              <p><strong>Email:</strong> your@email.com</p>
              <p><strong>Location:</strong> Sri Lanka (Remote)</p>
            </div>

            <div className="info-box">
              <h3>Connect with Me</h3>
              <p>Stay updated with my latest work.</p>

              <div className="social-buttons">
                <button>LinkedIn</button>
                <button>GitHub</button>
              </div>
            </div>

            <div className="availability">
              <h4>Availability Notice</h4>
              <p>
                Open to internships and junior roles. Response time within 24–48 hours.
              </p>
            </div>

          </div>

        </div>

        {/* BOTTOM INFO */}
        <div className="contact-bottom">
          <div>
            <h4>Project Timeline?</h4>
            <p>Small projects: 1–2 weeks. Larger ML systems: 4–6 weeks.</p>
          </div>

          <div>
            <h4>Service Locations?</h4>
            <p>Remote work available, open to travel if needed.</p>
          </div>

          <div>
            <h4>Preferred Tools?</h4>
            <p>Python, React, FastAPI, TensorFlow, SQL.</p>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}