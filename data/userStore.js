const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, 'users.json');

function readUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  try { return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8')); }
  catch { return []; }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function findByEmail(email) {
  return readUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

function findById(id) {
  return readUsers().find(u => u.id === id);
}

function createUser(data) {
  const users = readUsers();
  const user = {
    id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: data.name,
    email: data.email.toLowerCase(),
    password: data.password,     // already hashed by caller
    goal: data.goal || 'All languages',
    avatar: data.avatar || generateAvatarColor(),
    joinedAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    progress: {},                // { courseId: { completedKeys: [], lastActivity: ISO } }
    activity: [],                // [{ type, label, ts }]
    streak: { count: 0, lastDate: null }
  };
  users.push(user);
  writeUsers(users);
  return user;
}

function updateUser(id, patch) {
  const users = readUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...patch };
  writeUsers(users);
  return users[idx];
}

function safeUser(u) {
  const { password, ...safe } = u;
  return safe;
}

function generateAvatarColor() {
  const colors = [
    'linear-gradient(135deg,#6c63ff,#a89cff)',
    'linear-gradient(135deg,#ff6584,#ff9a9a)',
    'linear-gradient(135deg,#43e97b,#38f9d7)',
    'linear-gradient(135deg,#38b2f5,#0061d5)',
    'linear-gradient(135deg,#f7df1e,#f0a500)',
    'linear-gradient(135deg,#f44336,#b71c1c)',
    'linear-gradient(135deg,#00bcd4,#006064)'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Update streak based on today's date
function touchStreak(user) {
  const today = new Date().toISOString().slice(0, 10);
  const streak = user.streak || { count: 0, lastDate: null };
  if (streak.lastDate === today) return streak;           // already touched today
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return {
    count: streak.lastDate === yesterday ? streak.count + 1 : 1,
    lastDate: today
  };
}

module.exports = { findByEmail, findById, createUser, updateUser, safeUser, touchStreak };
