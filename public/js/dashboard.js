// ================================================
// CodeLearn Pro — Dashboard JS
// ================================================

const API = '/api';
let currentUser   = null;
let allCourses    = [];
let userProgress  = {};
let userActivity  = [];

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  guardAuth();
  initSidebar();
  initSectionNav();
  initSearch();
  await Promise.all([fetchUser(), fetchCourses()]);
  await fetchProgress();
  renderDashboard();
});

// ── Auth guard ─────────────────────────────────
function guardAuth() {
  if (!localStorage.getItem('cl-token')) {
    window.location.href = '/login';
  }
}

// ── Theme ──────────────────────────────────────
function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const icon = btn.querySelector('i');
  const saved = localStorage.getItem('cl-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  btn.addEventListener('click', () => {
    const cur  = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('cl-theme', next);
  });
}

// ── Sidebar toggle (mobile) ────────────────────
function initSidebar() {
  const sidebar  = document.getElementById('dbSidebar');
  const overlay  = document.getElementById('dbOverlay');
  const hamburger = document.getElementById('dbHamburger');
  const close    = document.getElementById('sidebarClose');
  const open = () => { sidebar.classList.add('open'); overlay.classList.add('show'); };
  const shut = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  hamburger.addEventListener('click', open);
  close.addEventListener('click', shut);
  overlay.addEventListener('click', shut);

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('cl-token');
    localStorage.removeItem('cl-user');
    window.location.href = '/login';
  });
}

// ── Section navigation ─────────────────────────
function initSectionNav() {
  document.querySelectorAll('.db-nav-link[data-section]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      switchSection(link.dataset.section);
      // close sidebar on mobile
      document.getElementById('dbSidebar').classList.remove('open');
      document.getElementById('dbOverlay').classList.remove('show');
    });
  });
}

function switchSection(name) {
  document.querySelectorAll('.db-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.db-nav-link').forEach(l => l.classList.remove('active'));
  const section = document.getElementById(name);
  if (section) section.classList.add('active');
  const link = document.querySelector(`.db-nav-link[data-section="${name}"]`);
  if (link) link.classList.add('active');
}

// ── Search ─────────────────────────────────────
function initSearch() {
  document.getElementById('courseSearch').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.db-course-card').forEach(card => {
      const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
      card.style.display = name.includes(q) ? '' : 'none';
    });
  });
}

// ── Data fetching ───────────────────────────────
async function fetchUser() {
  const token = localStorage.getItem('cl-token');
  try {
    const res  = await fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (!res.ok) { logout(); return; }
    currentUser = data.user;
    localStorage.setItem('cl-user', JSON.stringify(currentUser));
  } catch {
    // fall back to cached user
    currentUser = JSON.parse(localStorage.getItem('cl-user') || 'null');
  }
}

async function fetchCourses() {
  try {
    const res  = await fetch('/api/courses');
    const data = await res.json();
    allCourses = data.data || [];
  } catch { allCourses = []; }
}

async function fetchProgress() {
  const token = localStorage.getItem('cl-token');
  try {
    const res  = await fetch('/api/auth/progress', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    userProgress = data.progress || {};
    userActivity = data.activity  || [];
  } catch {
    userProgress = {};
    userActivity = [];
  }
}

// ── Master render ───────────────────────────────
function renderDashboard() {
  if (!currentUser) return;
  const stats = calcStats();
  renderBanner(stats);
  renderStatCards(stats);
  renderContinueLearning(stats);
  renderCoursesSection(stats);
  renderAchievements(stats);
  renderActivity();
  renderProfile();
  initProfileForm();
  initResetProgress();
}

// ── Stats calculation ───────────────────────────
function calcStats() {
  let totalLessons = 0;
  const courseStats = {};

  allCourses.forEach(c => {
    const cp   = userProgress[c.id] || { completedKeys: [] };
    const done = cp.completedKeys.length;
    const pct  = c.lessonCount > 0 ? Math.round((done / c.lessonCount) * 100) : 0;
    courseStats[c.id] = { done, pct };
    totalLessons += done;
  });

  const coursesStarted = Object.values(courseStats).filter(s => s.done > 0).length;
  const xp = totalLessons * 10;
  const level = calcLevel(xp);
  const streak = currentUser?.streak?.count || 0;

  return { totalLessons, coursesStarted, xp, level, streak, courseStats };
}

function calcLevel(xp) {
  const levels = [
    { name: 'Newcomer',     min: 0,    max: 100,  color: '#94a3b8' },
    { name: 'Apprentice',   min: 100,  max: 300,  color: '#43e97b' },
    { name: 'Developer',    min: 300,  max: 700,  color: '#38b2f5' },
    { name: 'Engineer',     min: 700,  max: 1500, color: '#6c63ff' },
    { name: 'Expert',       min: 1500, max: 3000, color: '#fbbf24' },
    { name: 'Pro Coder',    min: 3000, max: 6000, color: '#ff6584' },
    { name: 'Code Master',  min: 6000, max: Infinity, color: '#f44336' }
  ];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].min) {
      return { ...levels[i], num: i + 1, xp,
        pct: Math.min(100, Math.round(((xp - levels[i].min) / (levels[i].max - levels[i].min)) * 100)),
        xpToNext: Math.max(0, levels[i].max - xp) };
    }
  }
  return levels[0];
}

// ── Welcome banner ──────────────────────────────
function renderBanner(stats) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const name = currentUser.name.split(' ')[0];

  document.getElementById('greetingText').textContent = `${greeting}! 👋`;
  document.getElementById('welcomeName').textContent = `Welcome back, ${name}!`;
  document.getElementById('welcomeSub').textContent =
    stats.totalLessons > 0
      ? `You've completed ${stats.totalLessons} lessons. Keep the streak going!`
      : `Ready to start learning? Pick a course below.`;

  // XP ring (circumference ~= 2π×34 ≈ 214)
  const offset = 214 - (stats.level.pct / 100) * 214;
  document.getElementById('xpRing').style.strokeDashoffset = offset;
  document.getElementById('xpVal').textContent = stats.xp;
  document.getElementById('xpLevelLabel').textContent = `Level ${stats.level.num} · ${stats.level.name}`;
  document.getElementById('xpNext').textContent =
    stats.level.xpToNext > 0 ? `${stats.level.xpToNext} XP to Level ${stats.level.num + 1}` : '🏆 Max Level!';

  // Avatar
  const initials = currentUser.name.split(' ').map(p => p[0]).join('').slice(0,2).toUpperCase();
  ['sidebarAvatar', 'topbarAvatar', 'profileAvatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = initials;
      el.style.background = currentUser.avatar || 'linear-gradient(135deg,#6c63ff,#a89cff)';
    }
  });

  document.getElementById('sidebarName').textContent = name;
  document.getElementById('sidebarLevel').textContent = `Level ${stats.level.num} · ${stats.level.name}`;
}

// ── Stat cards ──────────────────────────────────
function renderStatCards(stats) {
  animCount('statXP', stats.xp);
  animCount('statLessons', stats.totalLessons);
  animCount('statStreak', stats.streak);
  animCount('statCourses', stats.coursesStarted);
}

function animCount(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const dur = 1200, start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

// ── Continue learning ───────────────────────────
function renderContinueLearning(stats) {
  const grid = document.getElementById('continueGrid');
  const started = allCourses.filter(c => stats.courseStats[c.id]?.done > 0);
  if (started.length === 0) {
    grid.innerHTML = `<div class="db-empty-state">
      <i class="fas fa-book-open"></i>
      <p>You haven't started any course yet.</p>
      <a href="/#courses" class="btn btn-primary" style="margin-top:12px">Browse Courses</a>
    </div>`;
    return;
  }
  grid.innerHTML = started.slice(0, 4).map(c => {
    const { done, pct } = stats.courseStats[c.id];
    return `
    <a href="/course?id=${c.id}" class="db-continue-card">
      <div class="db-continue-header" style="background:${c.gradient}">${c.icon}</div>
      <div class="db-continue-body">
        <h4>${c.title}</h4>
        <div class="db-continue-prog">
          <div class="db-prog-bar">
            <div class="db-prog-fill" style="width:${pct}%;background:${c.color}"></div>
          </div>
          <span class="db-prog-pct">${pct}%</span>
        </div>
        <span style="font-size:.75rem;color:var(--text-muted)">${done} of ${c.lessonCount} lessons done</span>
      </div>
    </a>`;
  }).join('');
}

// ── Courses section ─────────────────────────────
function renderCoursesSection(stats) {
  const grid = document.getElementById('dbCoursesGrid');
  grid.innerHTML = allCourses.map(c => {
    const { done, pct } = stats.courseStats[c.id] || { done: 0, pct: 0 };
    const status = done > 0 ? 'started' : 'not-started';
    const statusLabel = pct >= 100 ? 'Completed ✓' : done > 0 ? 'In Progress' : 'Not Started';
    return `
    <div class="db-course-card">
      <a href="/course?id=${c.id}" class="db-course-header" style="background:${c.gradient}">
        ${c.icon}
        <span class="db-course-status ${status}">${statusLabel}</span>
      </a>
      <div class="db-course-body">
        <h3>${c.title}</h3>
        <div class="db-course-prog">
          <div class="db-course-prog-bar">
            <div class="db-course-prog-fill" style="width:${pct}%;background:${c.color}"></div>
          </div>
          <span class="db-course-prog-pct" style="color:${c.color}">${pct}%</span>
        </div>
        <div class="db-course-meta">
          <span><i class="fas fa-check-circle"></i> ${done}/${c.lessonCount} done</span>
          <span><i class="fas fa-clock"></i> ${c.duration}</span>
        </div>
        <a href="/course?id=${c.id}" class="btn btn-primary db-course-btn">
          <i class="fas fa-${done > 0 ? 'play' : 'rocket'}"></i>
          ${done > 0 ? 'Continue' : 'Start Course'}
        </a>
      </div>
    </div>`;
  }).join('');
}

// ── Achievements ────────────────────────────────
const ACHIEVEMENTS = [
  { id: 'first_lesson', icon: '🚀', name: 'First Steps',       desc: 'Complete your first lesson.',          check: (s) => s.totalLessons >= 1 },
  { id: 'five_lessons', icon: '⭐', name: 'Getting Started',    desc: 'Complete 5 lessons.',                  check: (s) => s.totalLessons >= 5 },
  { id: 'ten_lessons',  icon: '🔥', name: 'On Fire',            desc: 'Complete 10 lessons.',                 check: (s) => s.totalLessons >= 10 },
  { id: 'fifty_lessons',icon: '💎', name: 'Dedicated Learner',  desc: 'Complete 50 lessons.',                 check: (s) => s.totalLessons >= 50 },
  { id: 'two_courses',  icon: '📚', name: 'Explorer',           desc: 'Start 2 different courses.',           check: (s) => s.coursesStarted >= 2 },
  { id: 'three_courses',icon: '🗺️', name: 'Adventurer',         desc: 'Start 3 different courses.',           check: (s) => s.coursesStarted >= 3 },
  { id: 'all_courses',  icon: '🏆', name: 'Completionist',      desc: 'Start all 6 courses.',                 check: (s) => s.coursesStarted >= 6 },
  { id: 'streak_3',     icon: '🌟', name: 'Consistent',         desc: 'Achieve a 3-day streak.',              check: (s) => s.streak >= 3 },
  { id: 'streak_7',     icon: '🔱', name: 'Week Warrior',       desc: 'Maintain a 7-day streak.',             check: (s) => s.streak >= 7 },
  { id: 'streak_30',    icon: '👑', name: 'Unstoppable',        desc: 'Maintain a 30-day streak.',            check: (s) => s.streak >= 30 },
  { id: 'xp_100',       icon: '⚡', name: 'XP Hunter',          desc: 'Earn 100 XP.',                         check: (s) => s.xp >= 100 },
  { id: 'xp_500',       icon: '🧠', name: 'Brain Power',        desc: 'Earn 500 XP.',                         check: (s) => s.xp >= 500 },
];

function renderAchievements(stats) {
  const grid = document.getElementById('achievementsGrid');
  const recentEl = document.getElementById('recentAchievements');
  const unlocked = [];

  grid.innerHTML = ACHIEVEMENTS.map(ach => {
    const isUnlocked = ach.check(stats);
    if (isUnlocked) unlocked.push(ach);
    return `
    <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
      ${isUnlocked ? '<div class="ach-unlocked-badge">Unlocked</div>' : ''}
      <span class="ach-icon">${ach.icon}</span>
      <div class="ach-name">${ach.name}</div>
      <div class="ach-desc">${ach.desc}</div>
    </div>`;
  }).join('');

  // Recent achievements in overview
  if (unlocked.length > 0) {
    recentEl.innerHTML = unlocked.slice(0, 4).map(a =>
      `<div class="recent-ach-chip">${a.icon} ${a.name}</div>`
    ).join('');
    if (unlocked.length > 0) {
      const badge = document.getElementById('newAchBadge');
      if (badge) badge.hidden = false;
    }
  }
}

// ── Activity feed ───────────────────────────────
function renderActivity() {
  const feed = document.getElementById('activityFeed');
  if (!userActivity.length) {
    feed.innerHTML = `<div class="db-empty-state">
      <i class="fas fa-history"></i><p>No activity yet — start a lesson to see it here!</p>
    </div>`;
    return;
  }
  feed.innerHTML = userActivity.slice(0, 20).map(ev => {
    const course = allCourses.find(c => c.id === ev.courseId);
    const ts = new Date(ev.ts);
    const ago = timeAgo(ts);
    return `
    <div class="activity-item">
      <div class="activity-dot"><i class="fas fa-check"></i></div>
      <div class="activity-info">
        <strong>${ev.label}</strong>
        <span>${course ? course.title + ' · ' : ''}${ago}</span>
      </div>
    </div>`;
  }).join('');
}

function timeAgo(date) {
  const s = Math.floor((Date.now() - date) / 1000);
  if (s < 60)   return 'just now';
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

// ── Profile ─────────────────────────────────────
function renderProfile() {
  if (!currentUser) return;
  const stats = calcStats();
  document.getElementById('profileName').textContent   = currentUser.name;
  document.getElementById('profileEmail').textContent  = currentUser.email;
  document.getElementById('profileGoal').textContent   = currentUser.goal || '—';
  document.getElementById('profileStreak').textContent = `${stats.streak} day${stats.streak !== 1 ? 's' : ''}`;
  document.getElementById('profileXP').textContent     = `${stats.xp} XP`;
  document.getElementById('profileJoined').textContent =
    new Date(currentUser.joinedAt).toLocaleDateString('en-GB', { year:'numeric', month:'long', day:'numeric' });
  document.getElementById('profileLevelBadge').textContent = `${stats.level.name} · Level ${stats.level.num}`;
  document.getElementById('editName').value = currentUser.name;
  document.getElementById('editGoal').value = currentUser.goal || 'All languages';

  // Profile XP in stats column
  document.getElementById('profileXP').textContent = `${stats.xp} XP`;
}

function initProfileForm() {
  document.getElementById('profileForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('editName').value.trim();
    const goal = document.getElementById('editGoal').value;
    if (!name) return;
    const token = localStorage.getItem('cl-token');
    try {
      const res  = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, goal })
      });
      const data = await res.json();
      if (res.ok) {
        currentUser = data.user;
        localStorage.setItem('cl-user', JSON.stringify(currentUser));
        renderProfile();
        renderBanner(calcStats());
        const msg = document.getElementById('profileSaveMsg');
        msg.hidden = false;
        setTimeout(() => msg.hidden = true, 3000);
      }
    } catch { /* ignore */ }
  });
}

// ── Reset progress ──────────────────────────────
function initResetProgress() {
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    document.getElementById('resetModal').classList.add('open');
  });
  document.getElementById('confirmResetBtn').addEventListener('click', async () => {
    const token = localStorage.getItem('cl-token');
    try {
      await Promise.all(allCourses.map(c =>
        fetch(`/api/auth/progress/${c.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        })
      ));
    } catch { /* ignore */ }
    // Clear local cache too
    allCourses.forEach(c => {
      localStorage.removeItem(`cl-done-${c.id}`);
      localStorage.removeItem(`cl-done-${currentUser?.id}-${c.id}`);
    });
    localStorage.removeItem('cl-progress');
    closeResetModal();
    await fetchProgress();
    renderDashboard();
  });
}

function closeResetModal() {
  document.getElementById('resetModal').classList.remove('open');
}

function logout() {
  localStorage.removeItem('cl-token');
  localStorage.removeItem('cl-user');
  window.location.href = '/login';
}

// Expose globals used by HTML onclick
window.switchSection  = switchSection;
window.closeResetModal = closeResetModal;
