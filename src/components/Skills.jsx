import "../styles/skills.css";

export default function Skills() {

  const skillCategories = [
    {
      title: "Programming & Development",
      skills: [
        "Python", "JavaScript", "Java", "PHP", "R",
        "React.js", "Node.js", "Express.js", "MERN Stack",
        "Flask", "Streamlit", "JSP", "JDBC",
        "HTML", "HTML5", "CSS", "Bootstrap"
      ]
    },
    {
      title: "Data Science & AI",
      skills: [
        "Machine Learning", "Artificial Intelligence",
        "Natural Language Processing (NLP)", "Computer Vision",
        "Generative AI", "LLaMA", "Ollama", "Google Gemini",
        "TensorFlow", "Pandas", "Data Analysis",
        "Data Mining", "Data Visualization", "Vision AI",
        "AutoML", "Tabular Prediction"
      ]
    },
    {
      title: "ML Algorithms",
      skills: [
        "Linear Regression", "Non-linear Regression",
        "Logistic Regression", "Decision Tree",
        "Random Forest", "Naive Bayes",
        "Support Vector Machine (SVM)"
      ]
    },
    {
      title: "Data Engineering & BI",
      skills: [
        "Data Warehousing", "ETL", "ETL Tools",
        "SSIS", "SSAS", "OLAP Cubes",
        "DAX", "Power BI", "Microsoft Power BI",
        "Microsoft Excel"
      ]
    },
    {
      title: "Databases",
      skills: [
        "MySQL", "MongoDB", "SQLite",
        "SQL Server", "SSMS",
        "SQL Server Management Studio",
        "Microsoft SQL Server", "phpMyAdmin"
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "AWS", "Amazon EC2", "Amazon S3",
        "Amazon VPC", "Amazon EBS", "Amazon EMI",
        "AWS Security", "Auto Scaling & Monitoring",
        "Azure", "Azure Functions",
        "Azure Resource Management",
        "Cloud Architecture", "DevOps App Services"
      ]
    },
    {
      title: "Mobile Development",
      skills: [
        "Android Studio", "Android SDK",
        "Android Design", "Android Testing",
        "Firebase"
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        "Jupyter", "Anaconda", "Packet Tracer",
        "Ubuntu Commands", "Pieces",
        "Network Security", "Packet Switching"
      ]
    },
    {
      title: "Business & Analysis",
      skills: [
        "Business Analysis", "Data Engineering",
        "Cloud Storage"
      ]
    },
    {
      title: "Soft Skills",
      skills: [
        "Communication", "Teamwork", "Leadership",
        "Team Management", "Team Building",
        "Time Management", "Creativity",
        "Research Skills", "English",
        "Software Development"
      ]
    }
  ];

  return (
    <section className="skills">
      <h2>Technical Toolbox</h2>

      <div className="timeline">

        {skillCategories.map((item, index) => (
          <div key={index} className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-card">
              <h3>{item.title}</h3>

              <div className="chips">
                {item.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}