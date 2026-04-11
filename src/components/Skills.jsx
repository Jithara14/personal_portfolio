import "../styles/skills.css";

export default function Skills() {
  const skills = [
    "Python", "React", "FastAPI", "MongoDB",
    "TensorFlow", "Docker", "AWS", "Pandas"
  ];

  return (
    <section className="skills">
      <h2>Technical Toolbox</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}
      </div>
    </section>
  );
}