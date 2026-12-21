const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();
const { initMySQL, isDbReady } = require("./backend/config/mysql");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Protect backend, database, and mobile build folders from static exposure
app.use(["/backend", "/database", "/android", "/www", "/scripts", "/play-store-assets"], (req, res) => {
  res.status(403).send("Forbidden");
});

app.use(express.static(path.join(__dirname, "public")));

// Root Route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Android App Links verification (serve before express.static, which ignores dotfiles)
app.get("/.well-known/assetlinks.json", (req, res) => {
  res.header("Content-Type", "application/json");
  res.sendFile(path.join(__dirname, "public", ".well-known", "assetlinks.json"));
});

// Direct Android APK Download Route for Google Chrome on Mobile (Wi-Fi update)
app.get("/download/learningpath.apk", (req, res) => {
  const apkPath = path.join(__dirname, "android", "app", "build", "outputs", "apk", "debug", "app-debug.apk");
  if (!fs.existsSync(apkPath)) {
    return res.status(404).send("APK build not found.");
  }
  res.header("Content-Type", "application/vnd.android.package-archive");
  res.download(apkPath, "LearningPath-v1.1.apk");
});

// SEO Sitemap & Robots Routes
app.get("/sitemap.xml", (req, res) => {
  res.header("Content-Type", "application/xml");
  res.sendFile(path.join(__dirname, "public", "sitemap.xml"));
});

app.get("/robots.txt", (req, res) => {
  res.header("Content-Type", "text/plain");
  res.sendFile(path.join(__dirname, "public", "robots.txt"));
});

// Friendly & backward-compatible routes for direct browser hits
app.get("/pages/home.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "dashboard", "home.html"));
});

app.get("/pages/login.html", (req, res) => {
  res.redirect("/pages/auth/login.html");
});

app.get("/pages/roadmap.html", (req, res) => {
  res.redirect("/pages/learning/roadmap.html");
});

app.get("/pages/quiz.html", (req, res) => {
  res.redirect("/pages/quiz/select-language.html");
});

app.get("/pages/practice.html", (req, res) => {
  res.redirect("/pages/practice/practice.html");
});

app.get("/pages/projects.html", (req, res) => {
  res.redirect("/pages/projects/projects.html");
});

app.get("/pages/admin.html", (req, res) => {
  res.redirect("/pages/admin/dashboard.html");
});

// API Status Route
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Learning-Path backend API is active!",
    database: isDbReady() ? "mysql" : "memory-fallback",
    version: "1.0.0"
  });
});

// Mount All Backend API Routes (Screen 15 API Structure)
const authRoutes = require("./backend/routes/authRoutes");
const userRoutes = require("./backend/routes/userRoutes");
const courseRoutes = require("./backend/routes/courseRoutes");
const progressRoutes = require("./backend/routes/progressRoutes");
const quizRoutes = require("./backend/routes/quizRoutes");
const projectRoutes = require("./backend/routes/projectRoutes");
const adminRoutes = require("./backend/routes/adminRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);

// Server initialization & MySQL connection
const HOST = process.env.HOST || "0.0.0.0";
initMySQL().then(() => {
  const server = app.listen(PORT, HOST, () => {
    console.log(`🚀 LearningPath running on http://localhost:${PORT} and http://127.0.0.1:${PORT}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use.`);
      console.error("Set PORT to another value before running npm start, for example: $env:PORT=8080; npm start");
    } else {
      console.error("Unable to start the LearningPath server:", error.message);
    }
    process.exitCode = 1;
  });
});
