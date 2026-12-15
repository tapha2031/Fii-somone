const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../middleware/authMiddleware");

const signUserToken = (user) =>
  jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || "user",
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

const register = async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password_hash: passwordHash,
      role: "user",
    });

    const user = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role || "user",
    };
    const token = signUserToken(user);
    return res.status(201).json({ token, user });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    return res.status(500).json({ message: "Error creating account", error: err.message });
  }
};

const login = async (req, res) => {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const row = await User.findOne({ where: { email } });

    if (!row) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const matches = await bcrypt.compare(password, row.password_hash);
    if (!matches) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const user = {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role || "user",
    };
    const token = signUserToken(user);
    return res.status(200).json({ token, user });
  } catch (err) {
    return res.status(500).json({ message: "Error signing in", error: err.message });
  }
};

const getMe = async (req, res) => {
  try {
    const row = await User.findByPk(req.user.id, {
      attributes: ["id", "name", "email", "role", "created_at"],
    });

    if (!row) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user: row });
  } catch (err) {
    return res.status(500).json({ message: "Error loading profile", error: err.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
};