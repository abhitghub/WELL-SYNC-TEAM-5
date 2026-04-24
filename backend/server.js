require("dotenv").config(); // Load environment variables at the very top
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

/**
 * 🛠️ SUPABASE CONFIGURATION VALIDATION
 * Confirms variables are loaded from the backend/.env root
 */
console.log("SUPABASE_URL:", process.env.SUPABASE_URL);
console.log("SUPABASE_SERVICE_ROLE_KEY exists:", !!process.env.SUPABASE_SERVICE_ROLE_KEY);

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("❌ SUPABASE CONFIG MISSING IN .ENV");
} else {
  console.log("✅ Supabase configuration loaded");
}

// Middlewares
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true
}));
app.use(express.json());

// Request Logger for debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Serve uploaded images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_health_advisor")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.error("Mongo Error ❌:", err.message));

// Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/profile", require("./src/routes/profile"));
app.use("/api/hospitals", require("./src/routes/hospitals"));
app.use("/api/members", require("./src/routes/members"));
app.use("/api/tutorial2", require("./src/routes/tutorial2"));

// Health check route
app.get("/", (req, res) => {
  res.send("WellSync API is Online ✅");
});

/**
 * 🚀 DYNAMIC PORT & ERROR HANDLING
 */
const PORT = process.env.PORT || 5008;

const server = app.listen(PORT, () => {
  console.log("-----------------------------------------");
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📡 API: http://127.0.0.1:${PORT}`);
  console.log("-----------------------------------------");
});

// Handle Port Conflict Errors
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("\n" + "!".repeat(50));
    console.error(`❌ Port ${PORT} already in use. Try another port or kill the process.`);
    console.error("💡 To kill process on Windows:");
    console.error(`   netstat -ano | findstr :${PORT}`);
    console.error(`   taskkill /PID <pid> /F`);
    console.error("!".repeat(50) + "\n");
    process.exit(1);
  } else {
    console.error("Server error:", err);
  }
});