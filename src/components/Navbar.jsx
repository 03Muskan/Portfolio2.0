import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm" style={{ backgroundColor: "#05070f !important" }}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#hero-section" style={{ color: "var(--blue-primary)", fontSize: "1.2rem" }}>
          Welcome To My Profile
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X color="white" /> : <Menu color="white" />}
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link" href="#hero-section">Home</a>
            </li>
            <li className="nav-item"><a className="nav-link" href="#about-section">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#skills-section">Skills</a></li>
            <li className="nav-item"><a className="nav-link" href="#art">Projects</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact-section">Contact</a></li>
          </ul>
        </div>
      </div>
      <style>{`
        .navbar-nav .nav-link {
          color: var(--text-light);
          margin-left: 18px;
          transition: 0.3s;
        }
        .navbar-nav .nav-link:hover, .navbar-nav .nav-link.active {
          color: var(--blue-primary);
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
