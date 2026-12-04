const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRoutes = require("./routes/user");
const { connect } = require("./db/db");

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);
app.use("/api/v1/user", userRoutes);

app.get("/", (req, res) => res.status(200).json({ success: true, message: "PulseWorks API is running" }));

const PORT = process.env.PORT || 5000;
connect().then(() => {
  app.listen(PORT, () => console.log(`API server running on port ${PORT}`));
});
exports.app = app;
