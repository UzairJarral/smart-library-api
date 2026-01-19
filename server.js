const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db"); // <-- IMPORT DB CONNECTION

const app = express();

// Middleware
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));

// Connect to MongoDB
connectDB(); // <-- CALL IT HERE

// Start server
app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});
