const aiRoutes = require("./routes/ai");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const authRoutes = require("./routes/auth");
const questionRoutes = require("./routes/question");

const app = express();

// =====================
// MIDDLEWARE
// =====================
app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);
// =====================
// ROUTES
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "ExamForge API is running" });
});

// =====================
// DATABASE + SERVER START
// =====================
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.NEW_MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });