require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const sequelize = require("./database/db");

// Register all Sequelize models and associations before syncing
require("./models/Place");
require("./models/User");
require("./models/Rating");

const placeRoutes = require("./routes/placeRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL,
    ].filter(Boolean),
  })
);
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/places", placeRoutes);

app.get("/", (req, res) => {
  res.send("FiiSomone backend is running");
});

const PORT = process.env.PORT || 5050;

sequelize
  .sync()
  .then(() => {
    console.log("Database synced with Sequelize");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync database:", err);
  });