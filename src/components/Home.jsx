import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/stats";
import Skills from "../components/Skills";
import ProjectNew from "../components/Project_new"; // ✅ use this
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Contact from "./Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Skills />
      <ProjectNew /> {/* ✅ featured section */}
      <Contact />
      <Footer />
    </>
  );
}