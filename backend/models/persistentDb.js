const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "..", "database");
const DB_FILE = path.join(DATA_DIR, "learningpath_data.json");

const DEFAULT_OWNER = {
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
};

function createInitialState() {
  return {
    users: [{ ...DEFAULT_OWNER }],
    userProgress: {},
    quizResults: [],
    projectSubmissions: []
  };
}

function loadDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const initial = createInitialState();
      saveDb(initial);
      return initial;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      const initial = createInitialState();
      saveDb(initial);
      return initial;
    }
    if (!Array.isArray(parsed.users) || parsed.users.length === 0) {
      parsed.users = [{ ...DEFAULT_OWNER }];
    }
    if (!parsed.userProgress || typeof parsed.userProgress !== "object") {
      parsed.userProgress = {};
    }
    if (!Array.isArray(parsed.quizResults)) {
      parsed.quizResults = [];
    }
    if (!Array.isArray(parsed.projectSubmissions)) {
      parsed.projectSubmissions = [];
    }
    return parsed;
  } catch (err) {
    console.warn("[Persistent DB] Recovery fallback:", err.message);
    return createInitialState();
  }
}

function saveDb(state) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = DB_FILE + ".tmp";
    fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), "utf8");
    fs.renameSync(tmpFile, DB_FILE);
    return true;
  } catch (err) {
    console.error("[Persistent DB] Write failed:", err.message);
    return false;
  }
}

module.exports = {
  DB_FILE,
  DEFAULT_OWNER,
  loadDb,
  saveDb
};
