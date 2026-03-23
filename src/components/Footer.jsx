import { Lock, Unlock } from "lucide-react";

function Footer({ isAdmin, setIsAdmin }) {
  const toggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      const pass = window.prompt("Enter Admin Passcode:");
      if (pass === "muskan123") setIsAdmin(true);
      else if (pass !== null) alert("Incorrect passcode.");
    }
  };
  return (
    <footer className="py-3 bg-dark text-white text-center mt-auto" style={{ backgroundColor: "#05070f !important" }}>
      <div className="d-flex justify-content-center align-items-center gap-2">
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          &copy; {new Date().getFullYear()} Muskan. All rights reserved.
        </p>
        <button 
          onClick={toggleAdmin} 
          className="btn btn-sm btn-link p-0 text-white" 
          title={isAdmin ? "Lock Admin" : "Unlock Admin"}
          style={{ cursor: "pointer", opacity: 1 }}
        >
          {isAdmin ? <Unlock size={14} /> : <Lock size={14} />}
        </button>
      </div>
    </footer>
  );
}

export default Footer;
