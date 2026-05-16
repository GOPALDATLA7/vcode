// ================================================
// CodeLearn Pro — Auth Page JS
// ================================================

document.addEventListener('DOMContentLoaded', () => {
  // Redirect if already logged in
  if (localStorage.getItem('cl-token')) {
    window.location.href = '/dashboard';
    return;
  }
  initTheme();
  initTabs();
  initPasswordToggles();
  initPasswordStrength();
  initForms();
  animateTypedName();
});

// ── Theme ──────────────────────────────────────
function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const icon = btn.querySelector('i');
  const saved = localStorage.getItem('cl-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  btn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('cl-theme', next);
  });
}

// ── Tab switching ───────────────────────────────
function initTabs() {
  const tabs  = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      forms.forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab + 'Form').classList.add('active');
      clearAlert();
      clearErrors();
    });
  });
}

// ── Show/hide password ──────────────────────────
function initPasswordToggles() {
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const icon  = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
      }
    });
  });
}

// ── Password strength meter ─────────────────────
function initPasswordStrength() {
  const input = document.getElementById('regPassword');
  if (!input) return;
  input.addEventListener('input', () => {
    const val = input.value;
    const score = calcStrength(val);
    const fill  = document.getElementById('strengthFill');
    const label = document.getElementById('strengthLabel');
    const colors = ['#ff6584', '#ff9a44', '#fbbf24', '#43e97b'];
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    fill.style.width  = `${(score + 1) * 25}%`;
    fill.style.background = colors[score];
    label.textContent = val ? labels[score] : 'Strength';
    label.style.color = val ? colors[score] : 'var(--text-muted)';
  });
}
function calcStrength(pw) {
  let s = 0;
  if (pw.length >= 8)  s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 3);
}

// ── Forms ───────────────────────────────────────
function initForms() {
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

async function handleLogin(e) {
  e.preventDefault();
  clearErrors(); clearAlert();
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  let valid = true;
  if (!email)    { setErr('loginEmailErr', 'Email is required.'); valid = false; }
  else if (!/\S+@\S+\.\S+/.test(email)) { setErr('loginEmailErr', 'Enter a valid email.'); valid = false; }
  if (!password) { setErr('loginPasswordErr', 'Password is required.'); valid = false; }
  if (!valid) return;

  setLoading('loginBtn', true);
  try {
    const res  = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) { showAlert(data.message); return; }
    saveSession(data.token, data.user);
    showAlert('Welcome back! Redirecting…', 'success');
    setTimeout(() => window.location.href = '/dashboard', 900);
  } catch {
    showAlert('Server error. Make sure the server is running.');
  } finally {
    setLoading('loginBtn', false);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  clearErrors(); clearAlert();
  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const goal     = document.getElementById('regGoal').value;
  const terms    = document.getElementById('agreeTerms').checked;
  let valid = true;
  if (!name)     { setErr('regNameErr', 'Full name is required.'); valid = false; }
  if (!email)    { setErr('regEmailErr', 'Email is required.'); valid = false; }
  else if (!/\S+@\S+\.\S+/.test(email)) { setErr('regEmailErr', 'Enter a valid email.'); valid = false; }
  if (!password) { setErr('regPasswordErr', 'Password is required.'); valid = false; }
  else if (password.length < 6) { setErr('regPasswordErr', 'Password must be at least 6 characters.'); valid = false; }
  if (!terms)    { setErr('regTermsErr', 'You must agree to the terms.'); valid = false; }
  if (!valid) return;

  setLoading('registerBtn', true);
  try {
    const res  = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, goal })
    });
    const data = await res.json();
    if (!res.ok) { showAlert(data.message); return; }
    saveSession(data.token, data.user);
    showAlert(`Account created! Welcome, ${data.user.name}! Redirecting…`, 'success');
    setTimeout(() => window.location.href = '/dashboard', 1000);
  } catch {
    showAlert('Server error. Make sure the server is running.');
  } finally {
    setLoading('registerBtn', false);
  }
}

// ── Session helpers ─────────────────────────────
function saveSession(token, user) {
  localStorage.setItem('cl-token', token);
  localStorage.setItem('cl-user', JSON.stringify(user));
}

// ── UI helpers ──────────────────────────────────
function showAlert(msg, type = 'error') {
  const el = document.getElementById('authAlert');
  const msgEl = document.getElementById('authAlertMsg');
  el.className = `auth-alert${type === 'success' ? ' success' : ''}`;
  msgEl.textContent = msg;
  el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function clearAlert() {
  const el = document.getElementById('authAlert');
  el.hidden = true;
}
function setErr(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}
function clearErrors() {
  document.querySelectorAll('.field-error').forEach(e => e.textContent = '');
}
function setLoading(btnId, state) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const spinner = btn.querySelector('.btn-spinner');
  btn.disabled = state;
  if (spinner) spinner.hidden = !state;
}

// ── Animated typed name in terminal ────────────
function animateTypedName() {
  const el = document.getElementById('typedName');
  if (!el) return;
  const names = ['Alice', 'Bob', 'Carlos', 'Diana', 'You'];
  let ni = 0, ci = 0, deleting = false;

  function tick() {
    const name = names[ni];
    if (!deleting) {
      el.textContent = name.slice(0, ++ci);
      if (ci === name.length) { deleting = true; setTimeout(tick, 1400); return; }
    } else {
      el.textContent = name.slice(0, --ci);
      if (ci === 0) { deleting = false; ni = (ni + 1) % names.length; setTimeout(tick, 300); return; }
    }
    setTimeout(tick, deleting ? 60 : 100);
  }
  setTimeout(tick, 800);
}
