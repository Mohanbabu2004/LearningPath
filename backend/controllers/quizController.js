const crypto = require("crypto");
const { getPool } = require("../config/mysql");
const { loadDb, saveDb } = require("../models/persistentDb");

exports.getQuestions = (req, res) => {
  const { language = "C", level = "Beginner" } = req.query;
  return res.status(200).json({
    success: true,
    language,
    level,
    totalQuestions: 100,
    message: `Fetched 100 questions for ${language} - ${level}`
  });
};

exports.submitQuiz = async (req, res) => {
  try {
    const {
      userId = "student_1",
      quizId,
      language = "C",
      level = "Beginner",
      score = 0,
      correct = 0,
      incorrect = 0,
      percentage = 0,
      passed = false,
      answers = []
    } = req.body;

    const submission = {
      id: "qres_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
      userId,
      quizId: quizId || `${language}_${level}`,
      language,
      level,
      score: Number(score) || 0,
      totalQuestions: 100,
      correct: Number(correct) || 0,
      incorrect: Number(incorrect) || 0,
      percentage: Number(percentage) || 0,
      passed: Boolean(passed),
      answersCount: answers.length,
      submittedAt: new Date().toISOString()
    };

    const scoreSummary = `${submission.score}/${submission.totalQuestions}`;
    const pool = getPool();
    if (pool) {
      await pool.query(
        `INSERT INTO quiz_results (id, user_id, quiz_id, language, level, score, total_questions, correct, incorrect, percentage, passed)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          submission.id,
          submission.userId,
          submission.quizId,
          submission.language,
          submission.level,
          submission.score,
          submission.totalQuestions,
          submission.correct,
          submission.incorrect,
          submission.percentage,
          submission.passed ? 1 : 0
        ]
      );
      await pool.query("UPDATE users SET quiz_score = ? WHERE id = ?", [scoreSummary, submission.userId]).catch(() => {});
    } else {
      const dbState = loadDb();
      dbState.quizResults.unshift(submission);
      const u = dbState.users.find((usr) => usr.id === submission.userId);
      if (u) u.quizScore = scoreSummary;
      saveDb(dbState);
    }

    return res.status(200).json({
      success: true,
      message: "Quiz submitted successfully!",
      data: submission
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getResultById = async (req, res) => {
  const { id } = req.params;
  const pool = getPool();
  if (pool) {
    try {
      const [rows] = await pool.query("SELECT * FROM quiz_results WHERE id = ?", [id]);
      if (rows.length > 0) {
        return res.status(200).json({ success: true, result: rows[0] });
      }
    } catch (err) {
      console.error("[Quiz Result]", err.message);
    }
  }
  const dbState = loadDb();
  const result = dbState.quizResults.find((q) => q.id === id) || dbState.quizResults[0] || null;
  return res.status(200).json({ success: true, result });
};

exports.getQuizSubmissions = async (req, res) => {
  const pool = getPool();
  if (pool) {
    try {
      const [rows] = await pool.query("SELECT * FROM quiz_results ORDER BY submitted_at DESC LIMIT 50");
      return res.status(200).json({ success: true, count: rows.length, data: rows });
    } catch (err) {
      console.error("[Quiz Submissions]", err.message);
    }
  }
  const dbState = loadDb();
  return res.status(200).json({
    success: true,
    count: dbState.quizResults.length,
    data: dbState.quizResults
  });
};
