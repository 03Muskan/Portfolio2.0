import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

function ProjectCard({ project, deleteProject, layout = "grid", isAdmin }) {
  if (layout === "row") {
    return (
      <div className="project-card-wrapper project-card p-4 shadow rounded-4 mb-5" style={{ backgroundColor: "var(--black-card)", border: "1px solid var(--border-dark)", position: "relative" }}>
        {isAdmin && (
          <button 
            onClick={() => deleteProject(project.id)}
            className="btn delete-project-btn position-absolute bottom-0 end-0 m-3 z-3"
            title="Delete Project"
          >
            <Trash2 size={18} />
          </button>
        )}
        <h3 className="project-title mb-3" style={{ color: "var(--blue-secondary)" }}>{project.title}</h3>
        <div className="row align-items-center">
          <div className="col-md-5">
            <img 
              src={project.image || "/blue_bg.jpg"} 
              alt={project.title} 
              className="project-img w-100 rounded-3 mb-3 mb-md-0" 
              style={{ objectFit: "cover", maxHeight: "300px", transition: "transform 0.5s ease" }}
            />
          </div>
          <div className="col-md-7">
            <p className="project-description" style={{ color: "var(--text-muted)", whiteSpace: "pre-wrap" }}>
              {project.description}
              <br /><br />
              {project.tools && <span><strong>Tools & Tech:</strong> {project.tools}</span>}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Grid layout for Home Page
  return (
    <div className="project-card-wrapper card h-100" style={{ backgroundColor: "var(--black-card)", border: "1px solid var(--border-dark)", position: "relative", transition: "0.4s ease" }}>
       {isAdmin && (
         <button 
            onClick={() => deleteProject(project.id)}
            className="btn delete-project-btn position-absolute bottom-0 end-0 m-2 z-3"
            style={{ padding: "0.25rem 0.5rem" }}
            title="Delete Project"
          >
            <Trash2 size={16} />
          </button>
       )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title project-title" style={{ color: "var(--blue-secondary)" }}>{project.title}</h5>
        <p className="card-text project-description flex-grow-1" style={{ color: "var(--text-muted)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical" }}>
          {project.description}
        </p>
        <Link to={`/projects#project-${project.id}`} className="btn btn-primary mt-3" style={{ alignSelf: "flex-start", backgroundColor: "var(--blue-primary)", border: "none" }}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;
