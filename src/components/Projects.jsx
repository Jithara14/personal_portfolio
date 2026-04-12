import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/projects.css";
import { useState } from "react";

export default function Projects() {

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
    "Accessibility Systems"
  ],
  img: "https://cdn-thumbnails.huggingface.co/social-thumbnails/spaces/KiranRand/voice-tts.png"
},
  {
  title: "Loan Prediction Data Warehouse & BI Solution",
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
 {
  title: "AI Chatbot using Google Gemini API",
  desc: "Developed an interactive AI chatbot using the Google Gemini API with HTML, CSS, and JavaScript. Integrated generative AI capabilities into a web interface to enable real-time conversational responses. This project enhanced my understanding of API integration, frontend development, and AI-driven applications, while strengthening problem-solving and user interface design skills.",
  category: "AI",
  skills: [
    "HTML5",
    "CSS",
    "JavaScript",
    "Google Gemini API",
    "API Integration",
    "Frontend Development"
  ],
  github: "https://github.com/Jithara14/AI-chat-bot",
  img: "https://cdn.neowin.com/news/images/uploaded/2024/08/1724861624_gemini_august_release_1.width-1600.format-webp.jpg"
},

{
  title: "E-Commerce Customer Churn Prediction System",
  desc: "Developed a machine learning-based customer churn prediction system as a group project for the FDM module (Y3S1). The system analyzes customer behavior and transaction data to identify users at risk of churning. Implemented and compared multiple classification algorithms including KNN, Decision Trees, Random Forest, AdaBoost, CatBoost, SGD, LDA, Logistic Regression, Extra Trees, Naive Bayes, Bagging, LightGBM, Gradient Boosting, and XGBoost to improve prediction accuracy. Built the application using Flask for backend integration and HTML/CSS for the frontend, enabling users to interact with the model and visualize predictions. The project strengthened skills in model evaluation, ensemble learning, and end-to-end ML deployment.",
  category: "ML",
  skills: [
    "Python",
    "Flask",
    "Machine Learning",
    "HTML5",
    "CSS",
    "Jupyter Notebook",
    "Google Colab",
    "Model Evaluation",
    "Ensemble Learning"
  ],
  img: "https://tse3.mm.bing.net/th/id/OIP.LqoXRzE8r9EKfn8tQ0O7wwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3"
},
{
  title: "Sales Data Visualization Dashboard using Power BI",
  desc: "Developed an interactive data visualization dashboard using Microsoft Power BI to analyze and present monthly sales performance of a company. Utilized MySQL as the data source and applied DAX functions to create calculated measures and enhance data insights. Designed visually appealing and user-friendly dashboards to highlight key trends, sales patterns, and business performance metrics. This individual project strengthened skills in data storytelling, visualization design, and business intelligence reporting.",
  category: "Data Viz",
  skills: [
    "Microsoft Power BI",
    "DAX",
    "MySQL",
    "Data Visualization",
    "Data Analysis",
    "Dashboard Design",
    "Creativity"
  ],
  img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
},
{
  title: "Cat vs Dog Image Classification Model",
  desc: "Developed an image classification model using Python in a Jupyter Notebook to accurately distinguish between cat and dog images. Implemented machine learning and deep learning techniques to preprocess image data, train the model, and evaluate its performance. This individual project strengthened skills in image processing, model training, and computer vision fundamentals.",
  category: "DL",
  skills: [
    "Python",
    "Image Classification",
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "Jupyter Notebook",
    "Data Preprocessing",
    "Model Evaluation"
  ],
  img: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/02/Cat-and-Dog-Classification-80.jpg"
},
{
  title: "Clothing Image Classification Model",
  desc: "Developed an image classification model using Python in a Jupyter Notebook to predict and categorize different types of clothing from images. Applied machine learning and deep learning techniques to preprocess image data, train the model, and evaluate its performance. This individual project enhanced skills in computer vision, pattern recognition, and model optimization.",
  category: "DL",
  skills: [
    "Python",
    "Image Classification",
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "Jupyter Notebook",
    "Data Preprocessing",
    "Model Evaluation"
  ],
  img: "https://tse3.mm.bing.net/th/id/OIP.ODE-3LMkHclhm5NbL8oGJQHaDE?rs=1&pid=ImgDetMain&o=7&rm=3"
},
{
  title: "Dinanga Enterprises – MERN Stack Web Application",
  desc: "Developed a real client-based web application for Dinanga Enterprises, an online hybrid platform for selling spare parts and providing automotive-related services. Built using the MERN stack, the system integrates MongoDB for efficient data management, Express.js and Node.js for scalable backend and API development, and React.js for a dynamic and responsive user interface. This group project, completed during second-year second-semester coursework, demonstrates full-stack development, team collaboration, and the practical implementation of modern web technologies to deliver a comprehensive solution for both customers and service providers.",
  category: "Full Stack",
  skills: [
    "MongoDB",
    "MERN Stack",
    "Node.js",
    "Express.js",
    "React.js",
    "REST APIs",
    "Full Stack Development",
    "Team Collaboration",
    "Project Management"
  ],
  img: "https://tse1.mm.bing.net/th/id/OIP.jc4Xz1XHdctpIuPG1oSbEQHaDh?rs=1&pid=ImgDetMain&o=7&rm=3"
},

{
  title: "Spin Win – Android Gaming Mobile Application",
  desc: "Developed an Android-based gaming mobile application as an individual second-year university project, focusing on mobile application development concepts. Built using Android Studio and the Android SDK, the app features an interactive 'spin the wheel' mechanism where users can win points and monetary rewards based on chance. Implemented engaging UI/UX design and conducted application testing to ensure smooth performance and usability. The project demonstrates skills in Android development, game logic implementation, and user experience design.",
  category: "Mobile App",
  skills: [
    "Android Studio",
    "Android SDK",
    "Android Development",
    "Mobile App Development",
    "UI/UX Design",
    "Android Testing",
    "Java/Kotlin",
    "Game Logic"
  ],
  img: "https://tse3.mm.bing.net/th/id/OIP.PFYz37RPHrAtPj8BXhz-qQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
},

{
  title: "TrueCaller-Inspired Contact Management Mobile App",
  desc: "Developed an Android-based contact management application inspired by TrueCaller, focusing on efficient and user-friendly contact handling. Built using Android Studio and Android SDK, the app enables users to add, update, and delete contact information seamlessly. Integrated Firebase and Cloud Storage for scalable data handling, along with SQLite for local data management. Designed an intuitive UI with a consistent lavender theme to enhance user experience. This project demonstrates skills in mobile app development, database integration, and UI/UX design, along with thorough application testing.",
  category: "Mobile App",
  skills: [
    "Android Studio",
    "Android SDK",
    "Android Development",
    "Firebase",
    "Cloud Storage",
    "SQLite",
    "Mobile App Development",
    "UI/UX Design",
    "Android Testing"
  ],
  img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c"
}
  ];

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  /* 🔥 TRACK EXPANDED CARD */
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  /* FILTER */
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || project.category === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <Navbar />

      <div className="projects-page">

        {/* HEADER */}
        <div className="projects-header">
          <div className="right">

            <input
              className="search"
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filter-buttons">
              {["All","AI", "ML", "DL","Full Stack","Mobile App", "Data Eng","Data Viz"].map((cat) => (
                <button
                  key={cat}
                  className={activeFilter === cat ? "active" : ""}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* GRID */}
        <div className="project-grid">

          {filteredProjects.map((p, i) => (
            <div className="project-card" key={i}>

              <div className="image-container">
                <img src={p.img} alt={p.title} />
                <span className="tag">{p.category}</span>
              </div>

              <div className="card-content">

                {/* TITLE */}
                <h3>{p.title}</h3>

                {/* SKILLS */}
                <div className="skills-list">
                  {p.skills.map((skill, idx) => (
                    <span key={idx}>{skill}</span>
                  ))}
                </div>

                {/* DESCRIPTION (SHOW ONLY WHEN CLICKED) */}
                {expandedIndex === i && (
                  <p className="project-desc">{p.desc}</p>
                )}

                {/* BUTTON */}
                <button
                  className="view-btn"
                  onClick={() => toggleExpand(i)}
                >
                  {expandedIndex === i ? "Hide Details ↑" : "View More ↓"}
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}