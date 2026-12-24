// Shared User Store for LearningPath Platform
// Contains only the verified Website Owner by default;
// public/student accounts are added here only when Create an Account is completed.
const registeredUsers = [
    {
        id: "owner_01",
        name: "R. Mohan Babu",
        email: "rmohanbabu817@gmail.com",
        gender: "Male",
        password: "Mohan@04",
        role: "admin",
        accountCompleted: true,
        coursesCount: 12,
        completedCount: 12,
        quizScore: "100/100",
        learningProgress: "100%",
        status: "Active",
        joinedDate: "Owner"
    }
];

module.exports = registeredUsers;
