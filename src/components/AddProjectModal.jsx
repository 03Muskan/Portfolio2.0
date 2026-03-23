import { useState } from "react";
import { X } from "lucide-react";

function AddProjectModal({ isOpen, onClose, addProject }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    tools: ""
  });

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setFormData({ ...formData, image: event.target.result });
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    
    addProject({
      ...formData,
      image: formData.image || "/blue_bg.jpg" // fallback image
    });
    
    setFormData({ title: "", description: "", image: "", tools: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop d-flex justify-content-center align-items-center" style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1050 }}>
      <div className="modal-dialog w-100" style={{ maxWidth: "500px", margin: "1.75rem auto" }}>
        <div className="modal-content" style={{ backgroundColor: "var(--black-card)", border: "1px solid var(--border-dark)", borderRadius: "12px", color: "var(--text-light)" }}>
          <div className="modal-header d-flex justify-content-between align-items-center p-3 border-bottom" style={{ borderColor: "var(--border-dark) !important" }}>
            <h5 className="modal-title" style={{ color: "var(--blue-primary)" }}>Add New Project</h5>
            <button onClick={onClose} className="btn text-white p-0 border-0 bg-transparent">
              <X size={24} />
            </button>
          </div>
          <div className="modal-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Project Title *</label>
                <input type="text" className="form-control bg-dark text-white border-secondary" name="title" value={formData.title} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Upload Image (Admin Only)</label>
                <input type="file" accept="image/*" className="form-control bg-dark text-white border-secondary" name="image" onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Tools & Tech</label>
                <input type="text" className="form-control bg-dark text-white border-secondary" name="tools" value={formData.tools} onChange={handleChange} placeholder="e.g. React, Tailwind" />
              </div>
              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea className="form-control bg-dark text-white border-secondary" name="description" value={formData.description} onChange={handleChange} rows="4" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100" style={{ backgroundColor: "var(--blue-primary)", border: "none" }}>Add Project</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProjectModal;
