import React, { useEffect, useState } from "react";
import axios from "axios";
import Certificates from "./Certificates";

// Individual Skill Component
const SkillItem = ({ skill, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(skill.name);

  const style = {
    background: "rgba(255, 255, 255, 0.1)",
    padding: "20px",
    borderRadius: "12px",
    fontSize: "1.2rem",
    fontWeight: "500",
    backdropFilter: "blur(6px)",
    textAlign: "center",
    position: "relative"
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: "#fff",
    color: "#2575fc",
    marginLeft: "5px"
  };

  const handleSave = () => {
    onUpdate(skill._id, { name: editedName });
    setIsEditing(false);
  };

  return (
    <li style={style}>
      {isEditing ? (
        <div>
          <input
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Skill Name"
          />
          <br />
          <button style={buttonStyle} onClick={handleSave}>
            Save
          </button>
          <button
            style={{ ...buttonStyle, backgroundColor: "#ff4d4d" }}
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <p>{skill.name}</p>
          <button style={buttonStyle} onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button
            style={{ ...buttonStyle, backgroundColor: "#ff4d4d" }}
            onClick={() => onDelete(skill._id)}
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
};

// Main Skills Component
function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSkill, setNewSkill] = useState("");
  const API_URL = "http://localhost:5000/api/skills";

  // Fetch skills
  const fetchSkills = async () => {
    try {
      const res = await axios.get(API_URL);
      setSkills(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Add skill
  const handleAddSkill = async () => {
    if (!newSkill.trim()) return;
    try {
      const res = await axios.post(API_URL, { name: newSkill });
      setSkills([...skills, res.data]);
      setNewSkill("");
    } catch (err) {
      console.error(err);
    }
  };

  // Delete skill
  const handleDeleteSkill = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setSkills(skills.filter((skill) => skill._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Update skill
  const handleUpdateSkill = async (id, updatedData) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updatedData);
      setSkills(skills.map((skill) => (skill._id === id ? res.data : skill)));
    } catch (err) {
      console.error(err);
    }
  };

  // Styles
  const sectionStyle = {
    minHeight: "100vh",
    padding: "80px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "40px",
    fontWeight: "bold"
  };

  const skillsListStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    listStyle: "none",
    padding: 0,
    maxWidth: "900px",
    width: "100%"
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    marginRight: "10px",
    width: "250px"
  };

  const addButtonStyle = {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#fff",
    color: "#2575fc",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <section id="skills" style={sectionStyle}>
      <h2 style={headingStyle}>Skills</h2>

      {/* Add Skill */}
      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Add new skill"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          style={inputStyle}
        />
        <button onClick={handleAddSkill} style={addButtonStyle}>
          Add
        </button>
      </div>

      {/* Skills List */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul style={skillsListStyle}>
          {skills.map((skill) => (
            <SkillItem
              key={skill._id}
              skill={skill}
              onDelete={handleDeleteSkill}
              onUpdate={handleUpdateSkill}
            />
          ))}
        </ul>
      )}

      {/* Certificates Section */}
      <Certificates />
    </section>
  );
}

export default Skills;
