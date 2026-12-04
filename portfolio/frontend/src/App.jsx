import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIAssistantWidget from "./components/AIAssistantWidget";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="ambient-bg min-h-screen text-stone-900 dark:text-stone-100 selection:bg-[#a78bfa]/25 selection:text-[#5b4d9e] dark:selection:text-[#c4b5fd]">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <AIAssistantWidget />
    </div>
  );
}

export default App;
