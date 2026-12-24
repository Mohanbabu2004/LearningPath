const registeredUsers = require("../models/userStore");
const { getPool } = require("../config/mysql");

const OWNER_EMAILS = ["rmohanbabu817@gmail.com", "mohan@example.com", "admin@learningpath.com"];
const FAKE_SEED_EMAILS = new Set(["ganesh@gmail.com", "ravi@example.com", "ananya@example.com", "test@example.com", "demo@example.com"]);

async function loadAllCompletedUsers() {
    const pool = getPool();
    if (pool) {
        try {
            const [rows] = await pool.query(
                "SELECT id, name, email, gender, role, courses_count, completed_count, quiz_score, learning_progress, status, joined_date FROM users ORDER BY created_at DESC"
            );
            return rows
                .filter((u) => u && u.email && !FAKE_SEED_EMAILS.has(String(u.email).toLowerCase().trim()))
                .map((u) => {
                    const emailLower = String(u.email || "").toLowerCase().trim();
                    const isOwner = OWNER_EMAILS.includes(emailLower) || u.role === "admin" || u.role === "owner";
                    return {
                        id: u.id,
                        name: u.name,
                        email: u.email,
                        gender: u.gender || "Male",
                        role: isOwner ? "admin" : "student",
                        accountCompleted: true,
                        coursesCount: Number(u.courses_count || 0),
                        completedCount: Number(u.completed_count || 0),
                        quizScore: u.quiz_score || "0/100",
                        learningProgress: u.learning_progress || "0%",
                        result: parseInt(u.quiz_score, 10) >= 70 ? "PASS" : "IN_PROGRESS",
                        status: u.status || "Active",
                        joinedDate: u.joined_date || "Recently"
                    };
                });
        } catch (err) {
            console.warn("[LearningPath Admin] MySQL users query fallback:", err.message);
        }
    }

    return registeredUsers
        .filter((u) => u && u.email && !FAKE_SEED_EMAILS.has(String(u.email).toLowerCase().trim()))
        .map((u) => {
            const emailLower = String(u.email || "").toLowerCase().trim();
            const isOwner = OWNER_EMAILS.includes(emailLower) || u.role === "admin" || u.role === "owner";
            return {
                id: u.id,
                name: u.name,
                email: u.email,
                gender: u.gender || "Male",
                role: isOwner ? "admin" : "student",
                accountCompleted: u.accountCompleted !== false,
                coursesCount: Number(u.coursesCount || 0),
                completedCount: Number(u.completedCount || 0),
                quizScore: u.quizScore || "0/100",
                learningProgress: u.learningProgress || "0%",
                result: parseInt(u.quizScore, 10) >= 70 ? "PASS" : "IN_PROGRESS",
                status: u.status || "Active",
                joinedDate: u.joinedDate || "Today"
            };
        });
}

exports.getDashboard = async (req, res) => {
    const users = await loadAllCompletedUsers();
    const publicPeople = users.filter((u) => u.role !== "admin");
    return res.status(200).json({
        success: true,
        platformStatus: "Working",
        metrics: {
            totalUsers: users.length,
            totalCompletedPublicAccounts: publicPeople.length,
            completed: users.filter((u) => u.completedCount > 0).length,
            inProgress: users.filter((u) => u.coursesCount > 0 && u.completedCount === 0).length,
            notStarted: users.filter((u) => u.coursesCount === 0).length
        }
    });
};

exports.getUsers = async (req, res) => {
    const users = await loadAllCompletedUsers();
    return res.status(200).json({
        success: true,
        platformStatus: "Working",
        totalCompletedPublicAccounts: users.filter((u) => u.role !== "admin").length,
        users
    });
};

exports.getCourses = async (req, res) => {
    return res.status(200).json({
        success: true,
        courses: [
            { id: "c", name: "C Programming", lessons: 10, questions: 300, status: "Open" },
            { id: "cpp", name: "C++", lessons: 10, questions: 300, status: "Open" },
            { id: "python", name: "Python", lessons: 10, questions: 300, status: "Open" }
        ]
    });
};

exports.getAnalytics = async (req, res) => {
    return res.status(200).json({
        success: true,
        analytics: {
            passPercentage: 72,
            failPercentage: 28,
            activeUsersPercentage: 85,
            totalQuizzesAttempted: 320
        }
    });
};
