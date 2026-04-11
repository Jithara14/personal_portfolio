import { Link } from "react-router-dom";
import "./../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">DataFolio</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button className="resume-btn">Resume</button>
    </nav>
  );
}