// Persistent User Store for LearningPath Platform
// Loads from & saves to database/learningpath_data.json automatically
// so accounts persist across server restarts even without external MySQL.
const { loadDb, saveDb } = require("./persistentDb");

const state = loadDb();
const registeredUsers = state.users;

registeredUsers.save = function () {
  const latest = loadDb();
  latest.users = registeredUsers;
  return saveDb(latest);
};

module.exports = registeredUsers;
