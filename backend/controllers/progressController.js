const { getPool } = require("../config/mysql");
const { loadDb, saveDb } = require("../models/persistentDb");

exports.getProgressByUserId = async (req, res) => {
  const { userId } = req.params;
  const pool = getPool();

  if (pool) {
    try {
      const [rows] = await pool.query(
        "SELECT language, level, topic, percentage, completed FROM user_progress WHERE user_id = ? ORDER BY updated_at DESC",
        [userId]
      );
      if (rows.length > 0) {
        const completedCourses = rows.filter((r) => Boolean(r.completed)).length;
        const avg = Math.round(rows.reduce((sum, r) => sum + Number(r.percentage || 0), 0) / rows.length);
        return res.status(200).json({
          success: true,
          userId,
          overallProgress: avg,
          completedCourses,
          totalCourses: 12,
          items: rows,
          currentTopic: {
            language: rows[0].language,
            level: rows[0].level,
            topic: rows[0].topic,
            progress: rows[0].percentage
          }
        });
      }
    } catch (err) {
      console.error("[Progress Get]", err.message);
    }
  }

  const dbState = loadDb();
  const userRows = Array.isArray(dbState.userProgress[userId]) ? dbState.userProgress[userId] : [];
  if (userRows.length > 0) {
    const completedCourses = userRows.filter((r) => Boolean(r.completed)).length;
    const avg = Math.round(userRows.reduce((sum, r) => sum + Number(r.percentage || 0), 0) / userRows.length);
    return res.status(200).json({
      success: true,
      userId,
      overallProgress: avg,
      completedCourses,
      totalCourses: 12,
      items: userRows,
      currentTopic: {
        language: userRows[0].language,
        level: userRows[0].level,
        topic: userRows[0].topic,
        progress: userRows[0].percentage
      }
    });
  }

  return res.status(200).json({
    success: true,
    userId,
    overallProgress: 0,
    completedCourses: 0,
    totalCourses: 12,
    items: [],
    currentTopic: {
      language: "C",
      level: "Beginner",
      topic: "Introduction",
      progress: 0
    }
  });
};

exports.updateProgress = async (req, res) => {
  const { userId } = req.params;
  const { language = "C", level = "Beginner", topic = "Introduction", percentage = 0, completed = false } = req.body;
  const pool = getPool();

  if (pool) {
    try {
      await pool.query(
        `INSERT INTO user_progress (user_id, language, level, topic, percentage, completed)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           level = VALUES(level),
           topic = VALUES(topic),
           percentage = GREATEST(percentage, VALUES(percentage)),
           completed = GREATEST(completed, VALUES(completed))`,
        [userId, language, level, topic, Number(percentage) || 0, completed ? 1 : 0]
      );
      const [rows] = await pool.query(
        "SELECT percentage, completed FROM user_progress WHERE user_id = ?",
        [userId]
      );
      if (rows.length > 0) {
        const completedCourses = rows.filter((r) => Boolean(r.completed)).length;
        const avg = Math.round(rows.reduce((sum, r) => sum + Number(r.percentage || 0), 0) / rows.length);
        await pool.query(
          "UPDATE users SET courses_count = ?, completed_count = ?, learning_progress = ? WHERE id = ?",
          [rows.length, completedCourses, avg + "%", userId]
        ).catch(() => {});
      }
    } catch (err) {
      console.error("[Progress Update]", err.message);
    }
  } else {
    const dbState = loadDb();
    if (!Array.isArray(dbState.userProgress[userId])) dbState.userProgress[userId] = [];
    const list = dbState.userProgress[userId];
    const existing = list.find((item) => item.language === language);
    if (existing) {
      existing.level = level;
      existing.topic = topic;
      existing.percentage = Math.max(Number(existing.percentage || 0), Number(percentage) || 0);
      existing.completed = Boolean(existing.completed || completed);
      existing.updatedAt = new Date().toISOString();
    } else {
      list.unshift({
        language,
        level,
        topic,
        percentage: Number(percentage) || 0,
        completed: Boolean(completed),
        updatedAt: new Date().toISOString()
      });
    }
    const u = dbState.users.find((usr) => usr.id === userId);
    if (u) {
      const completedCourses = list.filter((r) => Boolean(r.completed)).length;
      const avg = Math.round(list.reduce((sum, r) => sum + Number(r.percentage || 0), 0) / list.length);
      u.coursesCount = list.length;
      u.completedCount = completedCourses;
      u.learningProgress = avg + "%";
    }
    saveDb(dbState);
  }

  return res.status(200).json({
    success: true,
    message: `Progress updated for user ${userId}`,
    progress: { language, level, topic, percentage, completed }
  });
};
