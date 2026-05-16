// ================================================
// CodeLearn Pro — Main JavaScript
// ================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTheme();
  initHamburger();
  initCounters();
  initScrollReveal();
  loadCourses();
  initEditorTabs();
  initSmoothScroll();
});

// ── Navbar scroll effect ──────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    // Active link highlight
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === `#${current}`) l.classList.add('active');
    });
  });
}

// ── Dark/Light theme toggle ───────────────────────
function initTheme() {
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('i');
  const saved = localStorage.getItem('cl-theme') || 'dark';
  applyTheme(saved, icon);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, icon);
    localStorage.setItem('cl-theme', next);
  });
}
function applyTheme(theme, icon) {
  document.documentElement.setAttribute('data-theme', theme);
  icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

// ── Mobile hamburger ──────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');

  btn.addEventListener('click', () => {
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });

  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });
}

// ── Animated stat counters ────────────────────────
function initCounters() {
  const els = document.querySelectorAll('.stat-value[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      animateCounter(el, target);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  els.forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(step);
}

// ── Scroll reveal animation ───────────────────────
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// ── Load courses from API ─────────────────────────
async function loadCourses() {
  const grid = document.getElementById('coursesGrid');
  try {
    const res = await fetch('/api/courses');
    const { data } = await res.json();
    renderCourses(grid, data);
  } catch (e) {
    grid.innerHTML = `<div class="courses-loading" style="color:#ff6584">
      <i class="fas fa-exclamation-triangle"></i> Could not load courses. Please start the Node.js server.
    </div>`;
  }
}

function renderCourses(grid, courses) {
  const progress = getProgress();

  grid.innerHTML = courses.map((c, i) => {
    const pct = progress[c.id] || 0;
    const btnLabel = pct > 0 ? `Continue (${pct}%)` : 'Start Learning';
    const btnIcon = pct > 0 ? 'fa-play' : 'fa-rocket';

    return `
    <div class="course-card reveal" style="animation-delay:${i * 0.07}s"
         onclick="window.location.href='/course?id=${c.id}'">
      <div class="course-card-header" style="background:${c.gradient}">
        <div class="course-logo">${c.icon}</div>
      </div>
      <div class="course-card-body">
        <h3 class="course-title">${c.title}</h3>
        <p class="course-desc">${c.description}</p>
        <div class="course-tags">
          ${c.tags.map(t => `<span class="course-tag">${t}</span>`).join('')}
        </div>
        <div class="course-meta">
          <span><i class="fas fa-book-open"></i> ${c.lessonCount} lessons</span>
          <span><i class="fas fa-clock"></i> ${c.duration}</span>
          <span><i class="fas fa-users"></i> ${c.students.toLocaleString()}</span>
        </div>
        ${pct > 0 ? `
        <div class="course-progress">
          <div class="course-progress-bar" style="width:${pct}%;background:${c.color}"></div>
        </div>` : ''}
        <a href="/course?id=${c.id}" class="btn btn-primary course-btn">
          <i class="fas ${btnIcon}"></i> ${btnLabel}
        </a>
      </div>
    </div>`;
  }).join('');

  // Re-init scroll reveal for new cards
  initScrollReveal();
}

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem('cl-progress') || '{}');
  } catch { return {}; }
}

// ── Code editor tabs ──────────────────────────────
const codeSnippets = {
  python: `<span class="t-comment"># Python: Fibonacci sequence</span>
<span class="t-keyword">def</span> <span class="t-func">fibonacci</span>(n):
    <span class="t-string">"""Generate n Fibonacci numbers"""</span>
    a, b = <span class="t-num">0</span>, <span class="t-num">1</span>
    result = []
    <span class="t-keyword">for</span> _ <span class="t-keyword">in</span> <span class="t-func">range</span>(n):
        result.append(a)
        a, b = b, a + b
    <span class="t-keyword">return</span> result

fib = fibonacci(<span class="t-num">10</span>)
<span class="t-func">print</span>(<span class="t-string">f"Fibonacci: {fib}"</span>)
<span class="t-func">print</span>(<span class="t-string">f"Sum: {sum(fib)}"</span>)`,

  javascript: `<span class="t-comment">// JavaScript: Fibonacci with memoization</span>
<span class="t-keyword">const</span> memo = <span class="t-keyword">new</span> <span class="t-class">Map</span>();

<span class="t-keyword">function</span> <span class="t-func">fibonacci</span>(n) {
    <span class="t-keyword">if</span> (n &lt;= <span class="t-num">1</span>) <span class="t-keyword">return</span> n;
    <span class="t-keyword">if</span> (memo.<span class="t-func">has</span>(n)) <span class="t-keyword">return</span> memo.<span class="t-func">get</span>(n);
    <span class="t-keyword">const</span> result = <span class="t-func">fibonacci</span>(n-<span class="t-num">1</span>) + <span class="t-func">fibonacci</span>(n-<span class="t-num">2</span>);
    memo.<span class="t-func">set</span>(n, result);
    <span class="t-keyword">return</span> result;
}

<span class="t-keyword">const</span> fib = Array.<span class="t-func">from</span>({length:<span class="t-num">10</span>}, (_, i) => <span class="t-func">fibonacci</span>(i));
console.<span class="t-func">log</span>(<span class="t-string">"Fibonacci:"</span>, fib);
console.<span class="t-func">log</span>(<span class="t-string">"Sum:"</span>, fib.<span class="t-func">reduce</span>((a,b) => a+b, <span class="t-num">0</span>));`,

  c: `<span class="t-comment">/* C: Fibonacci sequence */</span>
<span class="t-keyword">#include</span> <span class="t-string">&lt;stdio.h&gt;</span>

<span class="t-keyword">int</span> <span class="t-func">fibonacci</span>(<span class="t-keyword">int</span> n) {
    <span class="t-keyword">if</span> (n &lt;= <span class="t-num">1</span>) <span class="t-keyword">return</span> n;
    <span class="t-keyword">return</span> <span class="t-func">fibonacci</span>(n-<span class="t-num">1</span>) + <span class="t-func">fibonacci</span>(n-<span class="t-num">2</span>);
}

<span class="t-keyword">int</span> <span class="t-func">main</span>() {
    <span class="t-keyword">int</span> sum = <span class="t-num">0</span>;
    printf(<span class="t-string">"Fibonacci: "</span>);
    <span class="t-keyword">for</span> (<span class="t-keyword">int</span> i = <span class="t-num">0</span>; i &lt; <span class="t-num">10</span>; i++) {
        <span class="t-keyword">int</span> val = <span class="t-func">fibonacci</span>(i);
        printf(<span class="t-string">"%d "</span>, val);
        sum += val;
    }
    printf(<span class="t-string">"\\nSum: %d\\n"</span>, sum);
    <span class="t-keyword">return</span> <span class="t-num">0</span>;
}`
};

const outputMap = {
  python: 'Fibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]<br/>Sum: 88',
  javascript: 'Fibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]<br/>Sum: 88',
  c: 'Fibonacci: 0 1 1 2 3 5 8 13 21 34<br/>Sum: 88'
};

function initEditorTabs() {
  const tabs = document.querySelectorAll('.editor-tab');
  const codeEl = document.getElementById('previewCode');
  const outputEl = document.querySelector('.output-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const lang = tab.dataset.lang;
      if (codeEl) codeEl.innerHTML = '\n' + codeSnippets[lang];
      if (outputEl) outputEl.innerHTML = outputMap[lang];
    });
  });
}

// ── Smooth scroll for anchor links ───────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
      document.getElementById('nav-links').classList.remove('open');
    });
  });
}
