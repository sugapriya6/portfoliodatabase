import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    githubLink: "",
    techStack: "",
  });
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  // Fetch projects
  const fetchProjects = () => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error fetching projects:", err));
  };

  // Add new project
  const handleAdd = () => {
    fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProject,
        techStack: newProject.techStack.split(",").map((t) => t.trim()),
      }),
    })
      .then((res) => res.json())
      .then(() => {
        fetchProjects();
        setNewProject({ title: "", description: "", githubLink: "", techStack: "" });
      })
      .catch((err) => console.error("Error adding project:", err));
  };

  // Delete project
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/projects/${id}`, {
      method: "DELETE",
    })
      .then(() => fetchProjects())
      .catch((err) => console.error("Error deleting project:", err));
  };

  // Update project
  const handleUpdate = () => {
    fetch(`http://localhost:5000/api/projects/${editingProject._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...editingProject,
        techStack: editingProject.techStack.split(",").map((t) => t.trim()),
      }),
    })
      .then(() => {
        fetchProjects();
        setEditingProject(null);
      })
      .catch((err) => console.error("Error updating project:", err));
  };

  const sectionStyle = {
    textAlign: "center",
    padding: "50px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    minHeight: "100vh",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
    maxWidth: "1000px",
    margin: "0 auto",
  };

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  const buttonStyle = {
    margin: "5px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  return (
    <section style={sectionStyle}>
      <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Projects</h2>

      {/* Add Project Form */}
      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Title"
          value={newProject.title}
          onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newProject.description}
          onChange={(e) =>
            setNewProject({ ...newProject, description: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="GitHub Link"
          value={newProject.githubLink}
          onChange={(e) =>
            setNewProject({ ...newProject, githubLink: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Tech Stack (comma separated)"
          value={newProject.techStack}
          onChange={(e) =>
            setNewProject({ ...newProject, techStack: e.target.value })
          }
        />
        <button style={buttonStyle} onClick={handleAdd}>
          Add Project
        </button>
      </div>

      {/* Project List */}
      <div style={gridStyle}>
        {projects.map((project) => (
          <div key={project._id} style={cardStyle}>
            {editingProject && editingProject._id === project._id ? (
              <>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title: e.target.value })
                  }
                />
                <input
                  type="text"
                  value={editingProject.description}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      description: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  value={editingProject.githubLink}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      githubLink: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  value={editingProject.techStack}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      techStack: e.target.value,
                    })
                  }
                />
                <button style={buttonStyle} onClick={handleUpdate}>
                  Save
                </button>
                <button
                  style={{ ...buttonStyle, background: "lightgray" }}
                  onClick={() => setEditingProject(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "blue" }}
                >
                  Github
                </a>
                {project.techStack?.length > 0 && (
                  <p>
                    <strong>Tech:</strong> {project.techStack.join(", ")}
                  </p>
                )}
                <button
                  style={{ ...buttonStyle, background: "orange" }}
                  onClick={() => setEditingProject({ ...project, techStack: project.techStack.join(", ") })}
                >
                  Edit
                </button>
                <button
                  style={{ ...buttonStyle, background: "red", color: "white" }}
                  onClick={() => handleDelete(project._id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
