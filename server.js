const express = require('express');
const cors    = require('cors');
const path    = require('path');

const apiRoutes  = require('./routes/api');
const { router: authRoutes } = require('./routes/auth');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);

// Page routes
app.get('/course',    (_, res) => res.sendFile(path.join(__dirname, 'public', 'course.html')));
app.get('/login',     (_, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/dashboard', (_, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));

// Fallback
app.get('*', (_, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => {
  console.log(`\n🚀 CodeLearn Pro is LIVE  →  http://localhost:${PORT}`);
  console.log(`🔑 Auth API              →  http://localhost:${PORT}/api/auth`);
  console.log(`📊 Dashboard             →  http://localhost:${PORT}/dashboard\n`);
});
