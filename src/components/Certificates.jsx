import React from "react";

function Certificates() {
  const certificates = [
    { title: "Full-Stack Web Development", link: "fullstack.jpg" },
    { title: "Web Development", link: "webdevelopment.jpg" },
    { title: "JavaScript", link: "javascript.png" }
  ];

  const sectionStyle = {
    marginTop: "40px",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    color: "#fff",
    width: "100%",
    maxWidth: "900px"
  };

  const certListStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap" // allows wrapping on smaller screens
  };

  const certItemStyle = {
    background: "rgba(255, 255, 255, 0.1)",
    padding: "20px",
    borderRadius: "12px",
    backdropFilter: "blur(6px)",
    textAlign: "center",
    minWidth: "200px"
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#fff",
    color: "#2575fc",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <div style={sectionStyle}>
      <h3 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>Certificates</h3>
      <div style={certListStyle}>
        {certificates.map((cert, index) => (
          <div key={index} style={certItemStyle}>
            <p>{cert.title}</p>
            <a href={cert.link} target="_blank" rel="noopener noreferrer">
              <button style={buttonStyle}>View Certificate</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificates;
