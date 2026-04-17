const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://127.0.0.1:27017/exp9crud";

// Middleware to read JSON data from request body
app.use(express.json());

// Simple home route to confirm server is running
app.get("/", (req, res) => {
  res.send("EXP-9 CRUD API is running");
});

// All user CRUD routes will start with /api/users
app.use("/api/users", userRoutes);

// Global handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Separate database connection function for clean code
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
}

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error.message);
  }
}

// Start the server only when this file is run directly
if (require.main === module) {
  startServer();
}

module.exports = app;
