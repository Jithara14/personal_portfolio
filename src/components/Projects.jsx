import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Housing Market Neural Network",
      desc: "Deep learning approach to predicting urban real estate fluctuations using longitudinal data.",
      category: "Machine Learning",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c"
    },
    {
      title: "Global Supply Chain Optimizer",
      desc: "Optimization system for logistics using real-time analytics and data visualization.",
      category: "Data Viz",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
    },
    {
      title: "Sentiment Engine for Fintech",
      desc: "NLP pipeline analyzing financial sentiment from earnings reports.",
      category: "NLP",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="projects-page">

        {/* HEADER */}
        <div className="projects-header">
          <div className="left">
            <h1>Portfolio Index</h1>
            <p>Exploring complex datasets through algorithms and visual stories.</p>
          </div>

          <div className="right">
            <input className="search" type="text" placeholder="Search projects..." />

            <div className="filter-buttons">
              <button className="active">All</button>
              <button>Machine Learning</button>
              <button>NLP</button>
              <button>Data Viz</button>
            </div>
          </div>
        </div>

        {/* PROJECT GRID */}
        <div className="project-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>

              <div className="image-container">
                <img src={p.img} />
                <span className="tag">{p.category}</span>
              </div>

              <div className="card-content">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>

                <div className="tech-stack">
                  <span>⚙️</span>
                  <span>📊</span>
                  <span>🧠</span>
                </div>

                <button className="view-btn">
                  View Case Study →
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="projects-cta">
          <div>
            <h2>Have a data challenge?</h2>
            <p>I’m currently looking for internships and collaborative research opportunities.</p>
          </div>

          <button>Let’s Talk →</button>
        </div>

      </div>

      <Footer />
    </>
  );
}