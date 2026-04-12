import "../styles/project_new.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProjectNew() {

  const text = "Turning Data into Impactful Solutions";
  const words = text.split(" ");

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  /* 🔥 EXPAND STATE */
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (index < words.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + words[index] + " ");
        setIndex(index + 1);
      }, 120);
      return () => clearTimeout(timeout);
    }
  }, [index, words]);

  const projects = [
    {
        title: "Voice Agentic Emotional TTS in Sinhala & Tamil",
  desc: "Conducted research on an intelligent smart reading system designed for visually impaired users, focusing on low-resource languages such as Sinhala and Tamil. Contributed specifically to the Sinhala language processing and Emotional Text-to-Speech (TTS) module. Developed models for Sinhala voice-assisted navigation and emotion-aware speech synthesis, enabling expressive and natural audio output. The system integrates OCR, retrieval-augmented generation (RAG), and voice interaction to support non-linear document navigation and improved accessibility. This work demonstrates the application of NLP, speech processing, and deep learning in building human-centered assistive technologies.",
  category: "AI",
  skills: [
    "Python",
    "Natural Language Processing",
    "Speech Processing",
    "Text-to-Speech (TTS)",
    "Emotion Recognition",
    "Machine Learning",
    "Deep Learning",
    "Sinhala NLP",
    "Human-Computer Interaction",
  ],
  img: "https://cdn-thumbnails.huggingface.co/social-thumbnails/spaces/KiranRand/voice-tts.png"
},
   { title: "Loan Prediction Data Warehouse & BI Solution",
  desc: "Built a complete end-to-end Business Intelligence solution using the Microsoft BI stack (SSIS, SSMS, SSAS) with datasets sourced from Kaggle (CSV and text files). Developed robust ETL pipelines using SSIS to clean, transform, and load data into a structured data warehouse. Designed a star schema in SSMS with fact and dimension tables to enable efficient querying. Created OLAP cubes using SSAS for multi-dimensional analysis of loan approval patterns. The project focused on analyzing and predicting loan approval outcomes based on factors such as income, credit history, loan amount, and applicant demographics. Visualized insights using Power BI and Excel dashboards to highlight key trends and risk factors in loan applications.",
  category: "Data Eng",
  skills: [
    "Data Warehousing",
    "SSIS",
    "SSMS",
    "SSAS",
    "ETL Pipelines",
    "OLAP Cubes",
    "SQL",
    "Data Analysis",
    "Power BI",
    "Microsoft Excel"
  ],
  img: "https://th.bing.com/th/id/R.3e0da94344779b2fb2652a40dd8a89a2?rik=dTM24ujqYOQVjQ&pid=ImgRaw&r=0"
},
   {
  title: "Local LLM Web App using Llama 3.2",
  desc: "Developed a local Large Language Model (LLM) web application using Python, Streamlit, and Ollama. Integrated the Llama 3.2 model to generate real-time intelligent responses while running entirely on a local machine without cloud dependency. Designed a simple and user-friendly interface that allows seamless interaction with the model, ensuring privacy, low latency, and offline accessibility.",
  category: "ML",
  skills: [
    "Python",
    "Ollama",
    "Streamlit",
    "LLaMA",
    "Large Language Models",
    "AI Application Development"
  ],
  img: "https://media.licdn.com/dms/image/v2/D5612AQHzH0D68mzJSA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1733721077577?e=2147483647&v=beta&t=r5EQC6nS-fybeQZmKdgzz_4nUEhCufZitCE41WDUZgA"
},
  ];

  return (
    <section className="projects-section">

      <div className="projects-header">
        <h2 className="typewriter-title">{displayText}</h2>

        <p className="projects-desc">
          Explore selected projects where I applied machine learning,
          data analysis, and AI to solve real-world problems.
        </p>

        <Link to="/projects" className="view-all-btn">
          View All Projects →
        </Link>
      </div>

      <div className="project-grid">
        {projects.map((p, i) => {
          const isActive = activeIndex === i;

          return (
            <div
              className={`project-card ${isActive ? "active" : ""}`}
              key={i}
            >
              <img src={p.img} alt={p.title} />

              <div className="card-content">
                <h3>{p.title}</h3>

                {/* 🔥 SKILLS */}
                <div className="skills-list">
                  {p.skills.map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </div>

                {/* 🔥 SHOW DESC ONLY WHEN ACTIVE */}
                {isActive && (
                  <p className="project-desc">{p.desc}</p>
                )}

                <button
                  onClick={() =>
                    setActiveIndex(isActive ? null : i)
                  }
                >
                  {isActive ? "Hide Details ↑" : "View More ↓"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}