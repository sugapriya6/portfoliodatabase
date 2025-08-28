const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// 1️⃣ Initialize app first
const app = express();
const PORT = process.env.PORT || 5000;

// 2️⃣ Middleware
app.use(cors());
app.use(express.json());

// 3️⃣ Import routes AFTER app is declared
const projectRoutes = require("./routes/projectRoutes");
const skillRoutes = require("./routes/skillRoutes"); // correct variable name
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contact", contactRoutes);


// 4️⃣ Use routes
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);

// 5️⃣ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// 6️⃣ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
