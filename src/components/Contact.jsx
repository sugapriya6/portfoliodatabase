import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const sectionStyle = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "50px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const headingStyle = {
    fontSize: "2.5rem",
    color: "#222",
    marginBottom: "20px",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
    maxWidth: "450px",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  };

  const inputStyle = {
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
    transition: "0.3s",
  };

  const inputFocus = {
    borderColor: "#007BFF",
    boxShadow: "0 0 5px rgba(0,123,255,0.5)",
  };

  const buttonStyle = {
    padding: "12px",
    background: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "0.3s",
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // reset form
      } else {
        setStatus(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setStatus("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <section id="contact" style={sectionStyle}>
      <h2 style={headingStyle}>Contact Me</h2>
      <form style={formStyle} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          required
          style={inputStyle}
          onFocus={(e) => (e.target.style = { ...inputStyle, ...inputFocus })}
          onBlur={(e) => (e.target.style = inputStyle)}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={formData.email}
          required
          style={inputStyle}
          onFocus={(e) => (e.target.style = { ...inputStyle, ...inputFocus })}
          onBlur={(e) => (e.target.style = inputStyle)}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          required
          style={inputStyle}
          onFocus={(e) => (e.target.style = { ...inputStyle, ...inputFocus })}
          onBlur={(e) => (e.target.style = inputStyle)}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        ></textarea>
        <button type="submit" style={buttonStyle}>
          Send Message
        </button>
      </form>

      {status && (
        <p style={{ marginTop: "15px", fontWeight: "bold", color: "#fff" }}>
          {status}
        </p>
      )}
    </section>
  );
}

export default Contact;
