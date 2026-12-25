const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// API Routes
const contactRouter = require("./routes/contact");
const eventsRouter = require("./routes/events");
const subscribeRouter = require("./routes/subscribe");
const joinRouter = require("./routes/join");
const sponsorsRouter = require("./routes/sponsors");

app.use("/api/contact", contactRouter);
app.use("/api/events", eventsRouter);
app.use("/api/subscribe", subscribeRouter);
app.use("/api/join", joinRouter);
app.use("/api/sponsors", sponsorsRouter);

// Serve Frontend Static Files
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// Fallback route for frontend navigation
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
