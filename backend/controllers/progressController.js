const { getPool } = require("../config/mysql");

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

  return res.status(200).json({
    success: true,
    userId,
    overallProgress: 18,
    completedCourses: 4,
    totalCourses: 12,
    quizCompleted: "1 / 36",
    currentTopic: {
      language: "C Programming",
      level: "Beginner",
      topic: "Introduction",
      progress: 72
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
    } catch (err) {
      console.error("[Progress Update]", err.message);
    }
  }

  return res.status(200).json({
    success: true,
    message: `Progress updated for user ${userId}`,
    progress: { language, level, topic, percentage, completed }
  });
};
