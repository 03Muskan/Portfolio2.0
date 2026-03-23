import { useState, useRef, useEffect } from "react";
import { Download, Plus, Upload, Mail, Phone, Linkedin, Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "../components/ProjectCard";
import AddProjectModal from "../components/AddProjectModal";

gsap.registerPlugin(ScrollTrigger);

function Home({ projects, deleteProject, addProject, isAdmin, resumeUrl, onUploadResume }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const maskTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "+=150%",
          scrub: 1.5,
          pin: true,
        },
      });

      maskTimeline
        .to(".will-fade", { opacity: 0, y: -50, stagger: 0.2, ease: "power1.inOut" })
        .to(".masked-img", {
          scale: 1.3,
          maskPosition: "center",
          maskSize: "1200%",
          duration: 1,
          ease: "power1.inOut",
        }, "<")
        .to("#masked-content", { opacity: 1, duration: 1, ease: "power1.inOut" });

      // Projects Mask Timeline
      const projectsMaskTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects-mask-trigger",
          start: "top top",
          end: "+=150%",
          scrub: 1.5,
          pin: true,
        },
      });

      projectsMaskTimeline
        .to(".projects-title-fade", { opacity: 0, y: -50, duration: 0.5, ease: "power1.inOut" })
        .to(".projects-mask-bg", {
          maskSize: "1200%",
          duration: 1,
          ease: "power1.inOut",
        }, "<");

      // Projects Grid Stagger
      gsap.from(".projects-stagger-card", {
        scrollTrigger: {
          trigger: "#projects-content-container",
          start: "top 80%",
          toggleActions: "play reverse play reverse"
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
      });

      // Heading animations with scroll in/out
      gsap.utils.toArray('.animated-heading').forEach(heading => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            bottom: "top 20%",
            toggleActions: "play reverse play reverse"
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out"
        });
      });

      // Skills stagger animation
      gsap.from(".animated-skill", {
        scrollTrigger: {
          trigger: "#skills-section",
          start: "top 80%",
          toggleActions: "play reverse play reverse"
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)"
      });

      // Profile picture entrance
      gsap.from("#profile-pic", {
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top 80%",
          toggleActions: "play reverse play reverse"
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  const skills = [
    "HTML", "CSS", "JavaScript", "Bootstrap", "React JS", "Node JS", 
    "MongoDB", "Express JS", "Figma", "Low & High-fidelity Wireframes", 
    "Interactive Prototypes", "Git and Github"
  ];

  const handleOpenResume = (e) => {
    e.preventDefault();
    if (resumeUrl.startsWith('data:')) {
      fetch(resumeUrl)
        .then(res => res.blob())
        .then(blob => {
          const fileURL = URL.createObjectURL(blob);
          window.open(fileURL, '_blank');
        });
    } else {
      window.open(resumeUrl, '_blank');
    }
  };

  return (
    <div ref={containerRef} style={{ overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <section id="hero-section" className="hero-section" style={{ position: "relative", minHeight: "100vh", backgroundImage: "linear-gradient(rgba(5, 5, 5, 0.7), rgba(5, 5, 5, 0.9)), url('/tech_bg.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", display: "flex", alignItems: "center" }}>
        
        {/* Background that reveals itself through mask */}
        <div className="masked-img" style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "linear-gradient(rgba(5, 5, 5, 0.6), rgba(5, 5, 5, 0.8)), url('/tech_bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          WebkitMaskImage: "url('/wireframe_icecream.png')", 
          WebkitMaskSize: "20%",
          WebkitMaskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskImage: "url('/wireframe_icecream.png')", 
          maskSize: "20%",
          maskPosition: "center",
          maskRepeat: "no-repeat",
          opacity: 0.8,
          zIndex: 1
        }}></div>

        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between section-padding" style={{ zIndex: 10 }}>
          <div className="hero-text text-center text-md-start">
            <h1 id="hero-name" className="fw-bold animated-heading text-shiny will-fade" style={{ fontSize: "4rem" }}>Muskan Sahu</h1>
            <p id="hero-role" className="lead fw-semibold animated-heading will-fade" style={{ color: "var(--text-light)", fontSize: "1.5rem" }}>MERN Stack Developer</p>
            <div id="hero-buttons" className="mt-4 will-fade">
              <a href="#about-section" className="btn btn-shiny m-1">Explore More</a>
              <button onClick={handleOpenResume} className="btn btn-outline-shiny m-1">
                <Download size={18} className="me-2" /> Resume
              </button>
              {isAdmin && (
                <>
                  <input 
                    type="file" 
                    accept=".pdf" 
                    className="d-none" 
                    ref={fileInputRef} 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => onUploadResume(event.target.result);
                        reader.readAsDataURL(file);
                      }
                    }} 
                  />
                  <button className="btn btn-shiny m-1" onClick={() => fileInputRef.current.click()}>
                    <Upload size={18} className="me-2" /> Upload Resume
                  </button>
                </>
              )}
            </div>
          </div>
          <div className="hero-image mt-5 mt-md-0 d-md-block will-fade" id="hero-image">
            <div id="profile-pic" className="profile-frame overflow-hidden d-flex justify-content-center align-items-center" style={{ width: "350px", height: "350px", border: "2px solid var(--blue-primary)", boxShadow: "0 0 30px rgba(64,145,108,0.3)" }}>
              <img src="/images/pic.jpg" alt="Muskan Profile" className="img-fluid w-100 h-100" style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>

        <div id="masked-content" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0, zIndex: 20, textAlign: "center", width: "100%", pointerEvents: "none" }}>
          <h2 style={{ fontSize: "3rem", color: "white", textShadow: "0px 0px 20px rgba(64,145,108,0.8)" }}>Scroll Down To Explore</h2>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about-section" className="about-section py-5" style={{ backgroundColor: "var(--black-card)" }}>
        <div className="container section-padding">
          <h2 className="text-center mb-4 animated-heading text-shiny">About Me</h2>
          <div className="row justify-content-center">
            <div 
              className="col-md-10 text-center spotlight-container" 
              onPointerMove={handlePointerMove}
              style={{ cursor: "default" }}
            >
              <p className="spotlight-text fs-5" style={{ lineHeight: "1.8" }}>
               I’m a MERN Stack Developer who loves crafting meaningful digital experiences where design meets functionality. With hands-on experience in MongoDB, Express, React, Node.js, and modern CSS frameworks like Tailwind and Bootstrap, I enjoy building full-stack applications that are highly performant, visually engaging, and easy to use. Driven by curiosity and creativity, I’m always exploring new technologies, experimenting with ideas, and turning concepts into robust, user-focused solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills-section" className="skills-section py-5" style={{ backgroundColor: "var(--black-bg)" }}>
        <div className="container section-padding text-center">
          <h2 className="mb-5 animated-heading text-shiny">Skills & Technologies</h2>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {skills.map((skill) => (
              <div key={skill} className="skills-badge animated-skill badge p-3 bg-dark border border-secondary text-light shadow-sm" style={{ fontSize: "1.1rem" }}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* PROJECTS SECTION */}
      <section id="projects-section" className="projects-section" style={{ zIndex: 30, padding: 0 }}>
        
        {/* Pinned Mask Background Phase */}
        <div id="projects-mask-trigger" style={{ height: "100vh", position: "relative", backgroundImage: "linear-gradient(rgba(5, 5, 5, 0.7), rgba(5, 5, 5, 0.9)), url('/tech_bg.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", overflow: "hidden" }}>
          <div className="projects-mask-bg" style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "linear-gradient(rgba(5, 5, 5, 0.8), rgba(5, 5, 5, 0.9)), url('/tech_bg.png')",
            backgroundSize: "cover", 
            backgroundPosition: "center",
            WebkitMaskImage: "url('/wireframe_icecream.png')", 
            WebkitMaskSize: "15%", 
            WebkitMaskPosition: "center", 
            WebkitMaskRepeat: "no-repeat",
            maskImage: "url('/wireframe_icecream.png')", 
            maskSize: "15%", 
            maskPosition: "center", 
            maskRepeat: "no-repeat",
            zIndex: 1
          }}></div>

          <div className="projects-title-fade position-absolute w-100 text-center" style={{ top: "50%", transform: "translateY(-50%)", zIndex: 2 }}>
            <h2 className="fw-bold text-shiny" style={{ fontSize: "4rem" }}>My Work</h2>
          </div>
        </div>

        {/* Scrollable Projects Grid Container */}
        <div id="projects-content-container" style={{ position: "relative", zIndex: 10, backgroundImage: "linear-gradient(rgba(5, 5, 5, 0.8), rgba(5, 5, 5, 0.9)), url('/tech_bg.png')", backgroundSize: "cover", backgroundPosition: "center", minHeight: "100vh" }}>
          <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom border-secondary pt-5">
              <h2 className="fw-bold text-shiny" style={{ margin: 0 }}>All Projects ({projects.length})</h2>
              {isAdmin && (
                <button className="btn btn-outline-shiny d-flex align-items-center" onClick={() => setIsModalOpen(true)}>
                  <Plus size={20} className="me-2" /> Add New Project
                </button>
              )}
            </div>

            <div className="row g-5">
              {projects.map((proj) => (
                <div key={proj.id} className="col-12 projects-stagger-card" id={`project-${proj.id}`}>
                  <ProjectCard project={proj} deleteProject={deleteProject} layout="row" isAdmin={isAdmin} />
                </div>
              ))}
            </div>

            {projects.length === 0 && (
              <div className="text-center py-5">
                <p style={{ color: "var(--text-muted)", fontSize: "1.2rem" }}>No projects available.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact-section" className="contact-section py-5" style={{ backgroundColor: "var(--black-bg)" }}>
        <div className="container section-padding text-center">
          <h2 className="mb-5 animated-heading text-shiny">Contact Me</h2>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="d-flex flex-column flex-md-row justify-content-around align-items-center gap-4">
                <a href="mailto:muskansahu79914@gmail.com" className="btn btn-link text-decoration-none text-light d-flex align-items-center" style={{ fontSize: "1.2rem", transition: "color 0.3s" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--blue-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-light)"}>
                  <Mail className="me-2" size={24} color="var(--blue-primary)" /> muskansahu79914@gmail.com
                </a>
                <a href="tel:+917694927656" className="btn btn-link text-decoration-none text-light d-flex align-items-center" style={{ fontSize: "1.2rem", transition: "color 0.3s" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--blue-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-light)"}>
                  <Phone className="me-2" size={24} color="var(--blue-primary)" /> +91-7694927656
                </a>
              </div>
              <div className="d-flex justify-content-center gap-4 mt-5">
                <a href="https://www.linkedin.com/in/muskan-sahu-427754311" target="_blank" rel="noreferrer" className="text-light" style={{ transition: "color 0.3s", cursor: "pointer" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--blue-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-light)"}>
                  <Linkedin size={40} />
                </a>
                <a href="https://github.com/03Muskan" target="_blank" rel="noreferrer" className="text-light" style={{ transition: "color 0.3s", cursor: "pointer" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--blue-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-light)"}>
                  <Github size={40} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} addProject={addProject} />
    </div>
  );
}

export default Home;
