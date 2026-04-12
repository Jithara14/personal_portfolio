import "../styles/hero.css";
import profileImg from "../assets/profile.png";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {

  const navigate = useNavigate();

  const text = `A passionate Data Scientist with a strong interest in AI and data-driven solutions. I enjoy transforming complex data into meaningful insights that support real-world decision-making.

My journey in technology blends analytical thinking with practical skills, specializing in Python, machine learning, and data analysis. I also have experience in building predictive models, working with real-world datasets, and developing intelligent systems using modern tools and frameworks.

Moving forward, I’m excited to continue learning, exploring advancements in AI, and collaborating on innovative projects that create impactful, data-driven solutions`;

  const words = text.split(" ");

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < words.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + words[index] + " ");
        setIndex(index + 1);
      }, 120);

      return () => clearTimeout(timeout);
    }
  }, [index, words]);

  return (
    <section className="hero">

      <div className="hero-left">
        <span className="badge">Available for industry 2026</span>

        <h1>
          Hi, I'm <span>Jithara Siriwardana</span>
        </h1>

        <p className="typewriter">
          {displayText}
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/projects")}
          >
            Explore My Work
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/contact")}
          >
            Let’s Connect
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="circle-wrapper">
          <div className="circle-inner">
            <img src={profileImg} alt="Jithara Siriwardana" />
          </div>
        </div>
      </div>

    </section>
  );
}