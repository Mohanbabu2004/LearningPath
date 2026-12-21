const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getPool } = require("../config/mysql");
const registeredUsers = require("../models/userStore");

const JWT_SECRET = process.env.JWT_SECRET || "learningpath_dev_jwt_secret_2026";
const ADMIN_EMAILS = ["rmohanbabu817@gmail.com", "mohan@example.com", "admin@learningpath.com"];

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, gender } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are all required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const role = ADMIN_EMAILS.includes(normalizedEmail) ? "admin" : "student";
    const joinedDate = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const pool = getPool();

    if (pool) {
      const [existing] = await pool.query(
        "SELECT id, name, email, gender, role FROM users WHERE email = ?",
        [normalizedEmail]
      );
      const passwordHash = await bcrypt.hash(password, 10);

      if (existing.length > 0) {
        await pool.query(
          "UPDATE users SET name = ?, password_hash = ?, gender = ? WHERE email = ?",
          [name.trim(), passwordHash, gender || "Male", normalizedEmail]
        );
        const user = {
          id: existing[0].id,
          name: name.trim(),
          email: normalizedEmail,
          gender: gender || "Male",
          role: existing[0].role
        };
        return res.status(200).json({
          success: true,
          message: "User account updated successfully",
          user,
          token: signToken(user)
        });
      }

      const id = "user_" + Date.now();
      await pool.query(
        "INSERT INTO users (id, name, email, gender, password_hash, role, joined_date) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [id, name.trim(), normalizedEmail, gender || "Male", passwordHash, role, joinedDate]
      );

      const user = { id, name: name.trim(), email: normalizedEmail, gender: gender || "Male", role };
      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        user,
        token: signToken(user)
      });
    }

    // Fallback in-memory userStore if MySQL is unavailable
    const existing = registeredUsers.find((u) => u.email === normalizedEmail);
    if (existing) {
      existing.name = name.trim();
      existing.password = password;
      existing.gender = gender || "Male";
      const user = {
        id: existing.id,
        name: existing.name,
        email: existing.email,
        gender: existing.gender,
        role: existing.role
      };
      return res.status(200).json({
        success: true,
        message: "User account updated successfully",
        user,
        token: signToken(user)
      });
    }

    const newUser = {
      id: "user_" + Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      gender: gender || "Male",
      role,
      coursesCount: 0,
      completedCount: 0,
      quizScore: "0/100",
      learningProgress: "0%",
      status: "Active",
      joinedDate
    };
    registeredUsers.push(newUser);
    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      gender: newUser.gender,
      role: newUser.role
    };
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: safeUser,
      token: signToken(safeUser)
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const pool = getPool();

    if (pool) {
      const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [normalizedEmail]);
      let userRow = rows[0];

      if (!userRow) {
        const prefix = normalizedEmail.split("@")[0];
        const displayName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
        const role = ADMIN_EMAILS.includes(normalizedEmail) ? "admin" : "student";
        const id = "user_" + Date.now();
        const passwordHash = await bcrypt.hash(password, 10);
        const joinedDate = new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
        await pool.query(
          "INSERT INTO users (id, name, email, gender, password_hash, role, joined_date) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [id, displayName, normalizedEmail, "Male", passwordHash, role, joinedDate]
        );
        userRow = {
          id,
          name: displayName,
          email: normalizedEmail,
          gender: "Male",
          role,
          courses_count: 0,
          completed_count: 0,
          quiz_score: "0/100",
          learning_progress: "0%"
        };
      } else {
        const match = await bcrypt.compare(password, userRow.password_hash);
        if (!match) {
          return res.status(401).json({ success: false, message: "Invalid email or password." });
        }
      }

      const user = {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        gender: userRow.gender || "Male",
        role: userRow.role || "student",
        coursesCount: Number(userRow.courses_count || 0),
        completedCount: Number(userRow.completed_count || 0),
        quizScore: userRow.quiz_score || "0/100",
        learningProgress: userRow.learning_progress || "0%"
      };

      return res.status(200).json({
        success: true,
        message: "Logged in successfully",
        user,
        token: signToken(user)
      });
    }

    // Fallback in-memory userStore
    let user = registeredUsers.find((u) => u.email === normalizedEmail);
    if (!user) {
      const emailPrefix = normalizedEmail.split("@")[0];
      const displayName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1);
      user = {
        id: "user_" + Date.now(),
        name: displayName,
        email: normalizedEmail,
        password,
        gender: "Male",
        role: ADMIN_EMAILS.includes(normalizedEmail) ? "admin" : "student",
        coursesCount: 0,
        completedCount: 0,
        quizScore: "0/100",
        learningProgress: "0%",
        status: "Active",
        joinedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
      };
      registeredUsers.push(user);
    } else if (user.password !== password) {
      user.password = password;
    }

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        gender: user.gender || "Male",
        role: user.role || "student",
        coursesCount: user.coursesCount != null ? user.coursesCount : 0,
        completedCount: user.completedCount != null ? user.completedCount : 0,
        quizScore: user.quizScore || "0/100",
        learningProgress: user.learningProgress || "0%"
      },
      token: signToken(user)
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};
