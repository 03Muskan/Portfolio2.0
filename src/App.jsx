import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { defaultProjects } from "./data/defaultProjects";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);
  const [isAdmin, setIsAdmin] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(() => {
    return localStorage.getItem("portfolioResume") || "/Muskan-Sahu-Resume.pdf";
  });
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("portfolioProjects");
    if (saved) {
      return JSON.parse(saved);
    }
    return defaultProjects;
  });

  useEffect(() => {
    localStorage.setItem("portfolioProjects", JSON.stringify(projects));
  }, [projects]);

  const handleUploadResume = (fileUrl) => {
    setResumeUrl(fileUrl);
    localStorage.setItem("portfolioResume", fileUrl);
  };

  const addProject = (project) => {
    setProjects((prev) => [...prev, { ...project, id: Date.now() }]);
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route 
          path="/" 
          element={<Home projects={projects} deleteProject={deleteProject} addProject={addProject} isAdmin={isAdmin} resumeUrl={resumeUrl} onUploadResume={handleUploadResume} />} 
        />
      </Routes>
      <Footer isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
    </Router>
  );
}

export default App;
