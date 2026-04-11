import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">

      {/* LEFT */}
      <div className="hero-left">
        <span className="badge">Available for internships 2026</span>

        <h1>
          Hi, I'm <span>Jithara</span>
        </h1>

        <p>
          AI Engineer & Full Stack Developer building intelligent systems.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Explore My Work</button>
          <button className="secondary-btn">Let’s Connect</button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c" />
      </div>

    </section>
  );
}