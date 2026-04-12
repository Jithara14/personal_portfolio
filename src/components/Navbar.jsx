import { Link } from "react-router-dom";
import "./../styles/navbar.css";

import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT */}
      <h1 className="logo">Jithara</h1>

      {/* 🔥 CENTER (ABSOLUTE) */}
      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact Me</Link>
      </div>

      {/* RIGHT */}
      <div className="nav-right">

        <div className="social-buttons">

          <a href="mailto:jithara456@gmail.com" title="Email">
            <FaEnvelope />
          </a>

          <a
            href="https://www.linkedin.com/in/jithara-siriwardana-029897246/"
            target="_blank"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/Jithara14"
            target="_blank"
          >
            <FaGithub />
          </a>

        </div>

        <button className="resume-btn">Resume</button>

      </div>

    </nav>
  );
}