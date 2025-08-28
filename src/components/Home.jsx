import React from "react";

function Home() {
  const sectionStyle = {
    display: "flex",
    alignItems: "center",
    padding: "80px 10%",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    flexWrap: "wrap",
    gap: "40px", // spacing between text and image
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const textStyle = {
    flex: "1",
    minWidth: "300px",
    textAlign: "left",
  };

  const headingStyle = {
    fontSize: "28px",
    color: "#ffdd57",
    marginBottom: "10px",
    letterSpacing: "1px",
  };

  const nameStyle = {
    fontSize: "52px",
    fontWeight: "bold",
    background: "linear-gradient(90deg, #ff7eb3, #ff758c, #ffdd57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "20px",
  };

  const paragraphStyle = {
    fontSize: "18px",
    lineHeight: "1.8",
    color: "#f1f1f1",
    marginBottom: "20px",
  };

  const rightStyle = {
    flex: "0 0 320px", // keep image width fixed
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const imgStyle = {
    width: "320px",
    height: "320px",
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.4)",
    border: "5px solid #ffdd57",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  return (
    <section id="home" style={sectionStyle}>
      {/* Left Content */}
      <div style={textStyle}>
        <h2 style={headingStyle}>Hello</h2>
        <h1>
          I'm <span style={nameStyle}>Sugapriya S</span>
        </h1>
      <p style={paragraphStyle}>
  A passionate Frontend Developer creating modern, responsive, and
  user-friendly web experiences. I love turning ideas into elegant
  digital solutions. Skilled in HTML, CSS, JavaScript, React.js, and
  modern web technologies, I focus on building clean, scalable, and
  performance-optimized websites. I enjoy collaborating with teams,
  learning new frameworks, and continuously improving my craft to deliver
  engaging user experiences.
</p>

      </div>

      {/* Right Profile Image */}
      <div style={rightStyle}>
        <img
          src="https://media.istockphoto.com/id/870048294/vector/business-woman-avatar-portrait-icon-image.jpg?s=170667a&w=0&k=20&c=N0E8698Ymnx1M9YXiKNAH1YGqaYYLBP84_pTjOTVCfw="
          alt="Profile"
          style={imgStyle}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
      </div>
    </section>
  );
}

export default Home;
