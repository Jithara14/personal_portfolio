import "../styles/project_new.css";
import { Link } from "react-router-dom";

export default function ProjectNew() {

  const projects = [
    {
      title: "Predictive Health Analytics",
      desc: "ML model for predicting patient outcomes.",
      img: "https://images.unsplash.com/photo-1581090700227-1e8a5f5c9c77"
    },
    {
      title: "Global Supply Chain Optimizer",
      desc: "Logistics optimization system.",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
    },
    {
      title: "Sentiment Analysis Engine",
      desc: "NLP model for financial sentiment.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    }
  ];

  return (
    <section className="projects-section">

      {/* HEADER */}
      <div className="projects-header">
        <div>
          <span className="badge">Selected Works</span>
          <h2>Featured Case Studies</h2>
          <p>
            A deep dive into my analytical process, technical implementation,
            and real-world impact.
          </p>
        </div>

        {/* 🔥 BUTTON */}
        <Link to="/projects" className="view-all">
          View All Projects →
        </Link>
      </div>

      {/* GRID */}
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <img src={p.img} />

            <div className="card-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              <button>View Details →</button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}