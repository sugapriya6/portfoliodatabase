const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Project = require("./models/Project");

dotenv.config(); // Load .env variables

// Sample project data
const projects = [
  {
    title: "Online Student Management System",
    description:
      "Developed a responsive CRUD application with localStorage persistence for managing student records.",
    githubLink: "https://github.com/sugapriya6/student_management.git",
    techStack: ["React.js", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Pinterest Clone",
    description:
      "Built a responsive image-sharing platform with filtering, infinite scroll, and pinned image persistence using localStorage.",
    githubLink: "https://github.com/sugapriya6/pinterest.git",
    techStack: ["React.js", "JavaScript", "CSS"],
  },
  {
    title: "Product Review System",
    description:
      "Created a star-rated product review system with real-time average ratings using PHP-MySQL integration.",
    githubLink: "https://github.com/sugapriya6/product_review.git",
    techStack: ["PHP", "MySQL", "HTML", "CSS"],
  },
];

// Connect to MongoDB and insert data
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ MongoDB connected...");

    // Clear old data
    await Project.deleteMany();
    console.log("🗑️ Old projects deleted");

    // Insert new seed data
    await Project.insertMany(projects);
    console.log("🌱 Projects seeded successfully!");

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error seeding projects:", err);
    mongoose.connection.close();
  });
