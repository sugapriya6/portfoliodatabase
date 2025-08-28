import React from "react";

function About() {
  const sectionStyle = {
    padding: "80px 10%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const containerStyle = {
    maxWidth: "900px",
    width: "100%",
  };

  const headingStyle = {
    fontSize: "3rem",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
    color: "#ffdd57",
  };

  const paragraphStyle = {
    fontSize: "1.1rem",
    lineHeight: "1.8",
    marginBottom: "25px",
    textAlign: "justify",
  };

  const listStyle = {
    listStyle: "disc",
    paddingLeft: "20px",
    marginBottom: "30px",
  };

  const linksContainer = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const linkStyle = {
    display: "inline-block",
    fontSize: "1rem",
    color: "#fff",
    textDecoration: "none",
    border: "1px solid #fff",
    padding: "10px 20px",
    borderRadius: "25px",
    fontWeight: "500",
    transition: "all 0.3s ease",
  };

  const handleHover = (e, hover = true) => {
    e.target.style.background = hover ? "#fff" : "transparent";
    e.target.style.color = hover ? "#764ba2" : "#fff";
  };

  return (
    <section style={sectionStyle}>
      <h2 style={headingStyle}>About Me</h2>
      <div style={containerStyle}>
        {/* Introduction */}
        <p style={paragraphStyle}>
          Hello! I am <strong>Sugapriya S</strong>, a passionate Frontend Developer
          dedicated to building responsive, visually appealing, and user-friendly
          web experiences. I love transforming ideas into engaging digital
          interfaces and continuously learning modern frameworks and technologies.
        </p>

        {/* Skills */}
        <p style={paragraphStyle}>My core skills include:</p>
        <ul style={listStyle}>
          <li>React.js, JavaScript, HTML, CSS</li>
          <li>Responsive Web Design & UI/UX Principles</li>
          <li>Performance Optimization & Accessibility</li>
          <li>Version Control with Git & GitHub</li>
        </ul>

        {/* Achievements / Motivation */}
        <p style={paragraphStyle}>
          I have successfully completed several projects and certifications that
          demonstrate my ability to craft clean, maintainable code and intuitive
          digital solutions. I thrive in collaborative environments and aim to
          contribute to impactful projects.
        </p>

        <p style={paragraphStyle}>
          I am constantly motivated to learn and adapt, focusing on building web
          applications that are both functional and enjoyable for users. My goal
          is to create experiences that leave a positive impact.
        </p>

        {/* Contact Links */}
        <div style={linksContainer}>
          <a
            href="https://www.linkedin.com/in/sugapriya06"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
            onMouseOver={(e) => handleHover(e, true)}
            onMouseOut={(e) => handleHover(e, false)}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/sugapriya6"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
            onMouseOver={(e) => handleHover(e, true)}
            onMouseOut={(e) => handleHover(e, false)}
          >
            GitHub
          </a>
          <a
            href="mailto:suga.71772218151@gct.ac.in"
            style={linkStyle}
            onMouseOver={(e) => handleHover(e, true)}
            onMouseOut={(e) => handleHover(e, false)}
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
