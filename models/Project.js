const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    githubLink: {
      type: String,
      required: true,
    },
    techStack: {
      type: [String], // Example: ["React", "Node.js", "MongoDB"]
      default: [],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "projects" }
);

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
