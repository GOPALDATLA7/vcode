const express = require('express');
const router  = express.Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const store   = require('../data/userStore');

const SECRET  = process.env.JWT_SECRET || 'codelearn_pro_secret_2025';
const SALT_ROUNDS = 10;

// ── Helper ──────────────────────────────────────────────
function sign(user) {
  return jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '30d' });
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token  = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Unauthorised' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
}

// ── POST /api/auth/register ─────────────────────────────
router.post('/register', async (req, res) => {
  const { name, email, password, goal } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
  if (password.length < 6)
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
  if (store.findByEmail(email))
    return res.status(409).json({ success: false, message: 'An account with that email already exists.' });

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user   = store.createUser({ name, email, password: hashed, goal });
  const token  = sign(user);
  res.status(201).json({ success: true, token, user: store.safeUser(user) });
});

// ── POST /api/auth/login ────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'Email and password are required.' });

  const user = store.findByEmail(email);
  if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password.' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ success: false, message: 'Invalid email or password.' });

  // Update streak + lastLogin
  const streak = store.touchStreak(user);
  store.updateUser(user.id, { lastLogin: new Date().toISOString(), streak });

  const token   = sign(user);
  const updated = store.findById(user.id);
  res.json({ success: true, token, user: store.safeUser(updated) });
});

// ── GET /api/auth/me ────────────────────────────────────
router.get('/me', authMiddleware, (req, res) => {
  const user = store.findById(req.user.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
  res.json({ success: true, user: store.safeUser(user) });
});

// ── POST /api/auth/progress ─────────────────────────────
// Body: { courseId, lessonKey, lessonTitle }
router.post('/progress', authMiddleware, (req, res) => {
  const { courseId, lessonKey, lessonTitle } = req.body;
  if (!courseId || !lessonKey)
    return res.status(400).json({ success: false, message: 'courseId and lessonKey required.' });

  const user = store.findById(req.user.id);
  const progress = user.progress || {};
  const cp = progress[courseId] || { completedKeys: [], lastActivity: null };

  // Add key if not already there
  if (!cp.completedKeys.includes(lessonKey)) {
    cp.completedKeys.push(lessonKey);
  }
  cp.lastActivity = new Date().toISOString();
  progress[courseId] = cp;

  // Log activity
  const activity = (user.activity || []).slice(-49);   // keep latest 50
  activity.unshift({ type: 'lesson', label: lessonTitle || lessonKey, courseId, ts: new Date().toISOString() });

  // Update streak
  const streak = store.touchStreak(user);

  store.updateUser(user.id, { progress, activity, streak });
  res.json({ success: true, progress: store.findById(user.id).progress });
});

// ── GET /api/auth/progress ──────────────────────────────
router.get('/progress', authMiddleware, (req, res) => {
  const user = store.findById(req.user.id);
  res.json({ success: true, progress: user.progress || {}, activity: user.activity || [] });
});

// ── DELETE /api/auth/progress ─── reset a course ────────
router.delete('/progress/:courseId', authMiddleware, (req, res) => {
  const user = store.findById(req.user.id);
  const progress = { ...user.progress };
  delete progress[req.params.courseId];
  store.updateUser(user.id, { progress });
  res.json({ success: true });
});

// ── PUT /api/auth/profile ───────────────────────────────
router.put('/profile', authMiddleware, async (req, res) => {
  const { name, goal } = req.body;
  const patch = {};
  if (name) patch.name = name;
  if (goal) patch.goal = goal;
  const updated = store.updateUser(req.user.id, patch);
  res.json({ success: true, user: store.safeUser(updated) });
});

module.exports = { router, authMiddleware };
