// ================================================
// CodeLearn Pro — Course Page JavaScript
// ================================================

let courseData = null;
let currentLevel = 'beginner';
let currentLesson = null;
let quizData = [];
let quizIndex = 0;
let quizAnswered = false;
let completedLessons = {};

document.addEventListener('DOMContentLoaded', () => {
  const courseId = new URLSearchParams(window.location.search).get('id');
  if (!courseId) {
    showError('No course ID specified.');
    return;
  }
  initTheme();
  initHamburger();
  initCourseSidebar();
  loadCourse(courseId);
  initLevelSelector();
});

function initCourseSidebar() {
  const toggle = document.getElementById('courseSidebarToggle');
  if (toggle) toggle.addEventListener('click', openSidebar);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLessonModal();
      closeSidebar();
    }
  });
}
function openSidebar() {
  document.getElementById('courseSidebar').classList.add('open');
  document.getElementById('courseSidebarOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  document.getElementById('courseSidebar').classList.remove('open');
  document.getElementById('courseSidebarOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

// ── Theme ──────────────────────────────────────────
function initTheme() {
  const btn = document.getElementById('themeToggle');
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

// ── Hamburger ─────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

// ── Load Course from API ──────────────────────────
async function loadCourse(id) {
  try {
    const res = await fetch(`/api/courses/${id}`);
    const { data } = await res.json();
    courseData = data;
    completedLessons = getCompletedLessons(id);
    renderCourse(data);
  } catch (e) {
    showError('Could not load course data. Make sure the server is running: <code>npm start</code>');
  }
}

function renderCourse(c) {
  document.title = `${c.title} — CodeLearn Pro`;

  // Hero
  const heroBg = document.getElementById('courseHeroBg');
  heroBg.style.background = c.gradient;

  const heroLogo = document.getElementById('heroLogo');
  heroLogo.textContent = c.icon;
  heroLogo.style.background = c.gradient;

  document.getElementById('heroTitle').textContent = c.title;
  document.getElementById('heroDesc').textContent = c.description;
  document.getElementById('breadcrumbName').textContent = c.title;
  document.getElementById('heroRating').textContent = c.rating;
  document.getElementById('heroStudents').textContent = `(${c.students.toLocaleString()} students)`;

  const tagsEl = document.getElementById('heroTags');
  tagsEl.innerHTML = c.tags.map(t => `<span class="course-tag">${t}</span>`).join('');

  const metaEl = document.getElementById('heroMeta');
  metaEl.innerHTML = `
    <span><i class="fas fa-book-open"></i> ${c.lessonCount} Lessons</span>
    <span><i class="fas fa-clock"></i> ${c.duration}</span>
    <span><i class="fas fa-users"></i> ${c.students.toLocaleString()} Students</span>
    <span><i class="fas fa-trophy"></i> Certificate Included</span>
  `;

  // Start button scroll
  document.getElementById('heroStartBtn').addEventListener('click', scrollToLesson);

  // Sidebar info
  document.getElementById('sidebarInfo').innerHTML = `
    <div class="info-item"><i class="fas fa-book-open"></i><span>${c.lessonCount} total lessons</span></div>
    <div class="info-item"><i class="fas fa-clock"></i><span>${c.duration} estimated</span></div>
    <div class="info-item"><i class="fas fa-signal"></i><span>All skill levels</span></div>
    <div class="info-item"><i class="fas fa-globe"></i><span>English language</span></div>
    <div class="info-item"><i class="fas fa-mobile-alt"></i><span>Mobile friendly</span></div>
    <div class="info-item"><i class="fas fa-certificate"></i><span>Certificate on completion</span></div>
  `;

  // Color accent for ring
  document.querySelector('.ring-fill').style.stroke = c.color;

  // Render sections
  renderOverview(c);
  renderCurriculum(c, currentLevel);
  renderCodeExamples(c, currentLevel);
  renderQuiz(c.id);
  updateProgress();
}

// ── Overview ──────────────────────────────────────
function renderOverview(c) {
  const totalLessons = c.curriculum.reduce((acc, s) => acc + s.lessons.length, 0);
  const levelDescriptions = {
    beginner: 'Start from zero. Master the syntax and core concepts.',
    intermediate: 'Go deeper with OOP, data structures, and real projects.',
    advanced: 'Professional techniques, performance, and production code.'
  };

  document.getElementById('overviewContent').innerHTML = `
    <div class="overview-grid">
      <div class="overview-item">
        <div class="overview-icon" style="background:rgba(108,99,255,0.15);color:#6c63ff">
          <i class="fas fa-graduation-cap"></i>
        </div>
        <div>
          <h5>Beginner Level</h5>
          <p>${levelDescriptions.beginner}</p>
        </div>
      </div>
      <div class="overview-item">
        <div class="overview-icon" style="background:rgba(255,101,132,0.15);color:#ff6584">
          <i class="fas fa-fire"></i>
        </div>
        <div>
          <h5>Intermediate Level</h5>
          <p>${levelDescriptions.intermediate}</p>
        </div>
      </div>
      <div class="overview-item">
        <div class="overview-icon" style="background:rgba(67,233,123,0.15);color:#43e97b">
          <i class="fas fa-bolt"></i>
        </div>
        <div>
          <h5>Advanced Level</h5>
          <p>${levelDescriptions.advanced}</p>
        </div>
      </div>
      <div class="overview-item">
        <div class="overview-icon" style="background:rgba(251,191,36,0.15);color:#fbbf24">
          <i class="fas fa-trophy"></i>
        </div>
        <div>
          <h5>Certificate</h5>
          <p>Earn a verified certificate upon completing all ${totalLessons} lessons.</p>
        </div>
      </div>
    </div>
  `;
}

// Global lesson registry — avoids JSON in onclick attributes
window._lessonRegistry = {};

// ── Curriculum ────────────────────────────────────
function renderCurriculum(c, level) {
  const section = c.curriculum.find(s => s.level === level);
  const levelEl = document.getElementById('levelLabel');
  const labels = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  if (levelEl) levelEl.textContent = labels[level];

  if (!section) {
    document.getElementById('curriculumContent').innerHTML =
      '<p style="color:var(--text-muted);padding:12px 0">No lessons for this level.</p>';
    return;
  }

  const lessonsHTML = section.lessons.map((lesson, idx) => {
    const key = `${c.id}-${level}-${lesson.id}`;
    // Store lesson safely in registry instead of encoding in HTML
    window._lessonRegistry[key] = { ...lesson, courseId: c.id, level };
    const done = !!completedLessons[key];
    return `
      <div class="lesson-item ${done ? 'done' : ''}" id="lesson-${idx}"
           data-lesson-key="${key}">
        <div class="lesson-num">${done ? '<i class="fas fa-check"></i>' : lesson.id}</div>
        <span class="lesson-title">${lesson.title}</span>
        <span class="lesson-duration"><i class="fas fa-clock"></i>${lesson.duration}</span>
        <i class="fas fa-chevron-right lesson-arrow"></i>
      </div>`;
  }).join('');

  document.getElementById('curriculumContent').innerHTML = `
    <div class="curriculum-section">
      <div class="curriculum-section-header">
        <h3 class="curriculum-section-title">${section.title}</h3>
        <span class="lesson-count-badge">${section.lessons.length} lessons</span>
      </div>
      <div class="lessons-list">${lessonsHTML}</div>
    </div>
  `;

  // Attach click handlers via data attribute — no JSON in HTML
  document.querySelectorAll('.lesson-item[data-lesson-key]').forEach(el => {
    el.addEventListener('click', () => {
      const lesson = window._lessonRegistry[el.dataset.lessonKey];
      if (lesson) openLessonModal(lesson, lesson.courseId, lesson.level);
    });
  });
}

// ── Code Examples (course page — shows first snippet of first 3 lessons) ──
function renderCodeExamples(c, level) {
  const section = c.curriculum.find(s => s.level === level);
  if (!section || section.lessons.length === 0) {
    document.getElementById('codeExamples').innerHTML =
      '<p style="color:var(--text-muted)">No examples for this level.</p>';
    return;
  }

  const lessons = section.lessons.slice(0, 3);
  document.getElementById('codeExamples').innerHTML = lessons.map(lesson => {
    // Support both new codeExamples[] array and legacy code string
    const examples = lesson.codeExamples
      || (lesson.code ? [{ title: 'Example', code: lesson.code }] : []);
    const first = examples[0];
    if (!first) return '';
    const safeCode = escapeHtml(first.code || '');
    return `
      <div class="code-example-card">
        <div class="code-example-header">
          <div class="code-example-title">
            <i class="fas fa-file-code"></i> ${lesson.title}
          </div>
          <button class="copy-btn" data-copy-idx="0"
            onclick="this.nextElementSibling && navigator.clipboard.writeText(this.closest('.code-example-card').querySelector('pre').textContent).then(()=>{this.innerHTML='<i class=\\'fas fa-check\\'></i> Copied!';setTimeout(()=>this.innerHTML='<i class=\\'fas fa-copy\\'></i> Copy',1500)})">
            <i class="fas fa-copy"></i> Copy
          </button>
        </div>
        <pre class="code-example-body">${safeCode}</pre>
        ${examples.length > 1 ? `<div class="code-example-more"><i class="fas fa-layer-group"></i> +${examples.length - 1} more examples — open lesson to view all</div>` : ''}
      </div>`;
  }).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function escapeForAttr(str) {
  if (!str) return '';
  return String(str).replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$/g,'\\$');
}

// ── Quiz ──────────────────────────────────────────
const quizBank = {
  c: [
    { q: 'Which operator is used to access a value through a pointer in C?', options: ['&', '*', '->', '::'], correct: 1 },
    { q: 'What does `malloc()` return if memory allocation fails?', options: ['-1', '0', 'NULL', 'false'], correct: 2 },
    { q: 'Which header file is needed for `printf()`?', options: ['<stdlib.h>', '<string.h>', '<math.h>', '<stdio.h>'], correct: 3 },
    { q: 'What is the size of `int` typically on a 64-bit system?', options: ['2 bytes', '4 bytes', '8 bytes', '16 bytes'], correct: 1 }
  ],
  java: [
    { q: 'Which keyword is used to prevent a class from being inherited in Java?', options: ['private', 'static', 'final', 'abstract'], correct: 2 },
    { q: 'What is the default value of an int instance variable in Java?', options: ['null', '-1', '0', 'undefined'], correct: 2 },
    { q: 'Which collection class maintains insertion order in Java?', options: ['HashSet', 'TreeSet', 'ArrayList', 'HashMap'], correct: 2 },
    { q: 'What does the `@Override` annotation do?', options: ['Creates a new method', 'Hides the parent method', 'Marks a method as overriding a parent method', 'Makes a method static'], correct: 2 }
  ],
  python: [
    { q: 'What does `//` operator do in Python?', options: ['Comment', 'Float division', 'Integer (floor) division', 'Power'], correct: 2 },
    { q: 'Which of these creates an empty set in Python?', options: ['{}', 'set()', '[]', 'set{}'], correct: 1 },
    { q: 'What is the output of `type(3.14)` in Python?', options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'double'>"], correct: 2 },
    { q: 'Which keyword is used to define a generator function?', options: ['return', 'yield', 'async', 'generate'], correct: 1 }
  ],
  html: [
    { q: 'Which HTML5 element is used for the main navigation links?', options: ['<menu>', '<links>', '<nav>', '<header>'], correct: 2 },
    { q: 'What attribute makes an input field required?', options: ['mandatory', 'must-fill', 'required', 'validate'], correct: 2 },
    { q: 'Which tag is used to create a hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], correct: 1 },
    { q: 'What does the `alt` attribute on an `<img>` tag provide?', options: ['Image title', 'Alternative text for accessibility', 'Image caption', 'Image source'], correct: 1 }
  ],
  css: [
    { q: 'Which CSS property controls the space between an element\'s border and its content?', options: ['margin', 'spacing', 'padding', 'gap'], correct: 2 },
    { q: 'What does `display: flex` do?', options: ['Hides the element', 'Makes children flex items', 'Adds animation', 'Sets float'], correct: 1 },
    { q: 'Which value of `position` removes an element from normal document flow?', options: ['relative', 'static', 'absolute', 'inherit'], correct: 2 },
    { q: 'What is the CSS selector for an element with class "box"?', options: ['#box', '.box', '*box', '$box'], correct: 1 }
  ],
  javascript: [
    { q: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'splice()'], correct: 0 },
    { q: 'What does `===` check in JavaScript?', options: ['Only value', 'Only type', 'Value and type', 'Neither'], correct: 2 },
    { q: 'What does `async/await` do?', options: ['Makes functions faster', 'Enables synchronous-style async code', 'Stops execution', 'Creates threads'], correct: 1 },
    { q: 'Which is NOT a valid way to declare a variable in modern JS?', options: ['let', 'const', 'var', 'def'], correct: 3 }
  ],
  // 'js' is the actual course ID used in courses.js
  js: [
    { q: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'splice()'], correct: 0 },
    { q: 'What does `===` check in JavaScript?', options: ['Only value', 'Only type', 'Value and type', 'Neither'], correct: 2 },
    { q: 'What does `async/await` do?', options: ['Makes functions faster', 'Enables synchronous-style async code', 'Stops execution', 'Creates threads'], correct: 1 },
    { q: 'Which is NOT a valid way to declare a variable in modern JS?', options: ['let', 'const', 'var', 'def'], correct: 3 }
  ]
};

function renderQuiz(courseId) {
  quizData = quizBank[courseId] || quizBank.python;
  quizIndex = 0;
  quizAnswered = false;
  showQuizQuestion();
}

function showQuizQuestion() {
  const q = quizData[quizIndex];
  document.getElementById('quizQuestion').textContent = q.q;
  document.getElementById('quizCounter').textContent = `${quizIndex + 1}/${quizData.length}`;
  document.getElementById('quizProgress').style.width = `${((quizIndex) / quizData.length) * 100}%`;
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('quizFeedback').className = 'quiz-feedback';
  document.getElementById('quizNext').disabled = true;
  document.getElementById('quizPrev').disabled = quizIndex === 0;
  quizAnswered = false;

  document.getElementById('quizOptions').innerHTML = q.options.map((opt, i) => `
    <button class="quiz-option" onclick="answerQuiz(${i}, ${q.correct})">${opt}</button>
  `).join('');
}

function answerQuiz(chosen, correct) {
  if (quizAnswered) return;
  quizAnswered = true;

  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach((o, i) => {
    o.disabled = true;
    if (i === correct) o.classList.add('correct');
    if (i === chosen && chosen !== correct) o.classList.add('wrong');
  });

  const feedback = document.getElementById('quizFeedback');
  if (chosen === correct) {
    feedback.textContent = '✅ Correct! Great job!';
    feedback.className = 'quiz-feedback correct';
  } else {
    feedback.textContent = `❌ Not quite. The answer is: "${quizData[quizIndex].options[correct]}"`;
    feedback.className = 'quiz-feedback wrong';
  }

  document.getElementById('quizNext').disabled = false;
}

function quizNav(dir) {
  quizIndex = Math.max(0, Math.min(quizData.length - 1, quizIndex + dir));
  if (quizIndex === quizData.length - 1 && dir === 1 && quizAnswered) {
    document.getElementById('quizProgress').style.width = '100%';
  }
  showQuizQuestion();
}

// ── Level Selector ────────────────────────────────
function initLevelSelector() {
  document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLevel = btn.dataset.level;
      if (courseData) {
        renderCurriculum(courseData, currentLevel);
        renderCodeExamples(courseData, currentLevel);
      }
    });
  });
}

// ── Lesson Modal ──────────────────────────────────
function openLessonModal(lesson, courseId, level) {
  currentLesson = { ...lesson, courseId, level };

  document.getElementById('modalTitle').textContent = lesson.title;
  document.getElementById('modalDuration').innerHTML = `<i class="fas fa-clock"></i> ${lesson.duration}`;

  // ── Notes ─────────────────────────────────────
  const notesBody = document.getElementById('modalNotesBody2');
  notesBody.innerHTML = lesson.notes
    ? formatNotes(lesson.notes)
    : '<p class="notes-empty">No notes available for this lesson.</p>';

  // ── Code examples (support array OR single string) ──
  const codeCol = document.getElementById('lv-code-col-inner');
  const examples = lesson.codeExamples
    || (lesson.code ? [{ title: 'Example', code: lesson.code }] : []);

  if (examples.length === 0) {
    codeCol.innerHTML = '<p class="notes-empty">No code example for this lesson.</p>';
  } else {
    codeCol.innerHTML = examples.map((ex, i) => `
      <div class="lv-code-block${i > 0 ? ' lv-code-block--sep' : ''}">
        <div class="lv-code-block-header">
          <span class="lv-code-block-title"><i class="fas fa-terminal"></i> ${ex.title}</span>
          <button class="lv-copy-btn" onclick="copyCodeBlock(this, ${i})">
            <i class="fas fa-copy"></i> Copy
          </button>
        </div>
        <pre class="lv-code" data-idx="${i}">${escHtml(ex.code)}</pre>
      </div>
    `).join('');
  }
  // store for copy
  window._currentExamples = examples;

  // Mark-complete button state
  const key = `${courseId}-${level}-${lesson.id}`;
  const btn = document.getElementById('lvCompleteBtn');
  if (completedLessons[key]) {
    btn.innerHTML = '<i class="fas fa-check-double"></i> Completed';
    btn.classList.add('done');
  } else {
    btn.innerHTML = '<i class="fas fa-check"></i> Mark Complete';
    btn.classList.remove('done');
  }

  document.getElementById('lessonViewer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function escHtml(str) {
  return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function copyCodeBlock(btn, idx) {
  const code = (window._currentExamples || [])[idx];
  if (!code) return;
  navigator.clipboard.writeText(code.code).then(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = '<i class="fas fa-copy"></i> Copy'; btn.classList.remove('copied'); }, 2000);
  });
}

function formatNotes(raw) {
  const iconMap = {
    '📌': { cls: 'pin',  label: 'Key Points'  },
    '💡': { cls: 'tip',  label: 'Pro Tip'      },
    '⚠️': { cls: 'warn', label: 'Watch Out'    },
    '🔑': { cls: 'key',  label: 'Syntax'       },
    '🧠': { cls: 'brain',label: 'Remember'     },
    '🚀': { cls: 'launch',label: 'Real World'  },
  };

  return raw.split('\n\n').map(block => {
    block = block.trim();
    if (!block) return '';

    for (const [emoji, { cls, label }] of Object.entries(iconMap)) {
      if (block.startsWith(emoji)) {
        const lines = block.split('\n');
        const header = lines[0].replace(emoji, '').trim() || label;
        const bodyLines = lines.slice(1);
        const items = bodyLines
          .filter(l => l.trim().startsWith('•') || l.trim().startsWith('-'))
          .map(l => `<li>${l.replace(/^[\s•\-]+/, '').trim()}</li>`)
          .join('');
        const plainLines = bodyLines
          .filter(l => !l.trim().startsWith('•') && !l.trim().startsWith('-') && l.trim())
          .map(l => `<p>${l.trim()}</p>`)
          .join('');
        return `<div class="notes-section notes-${cls}">
          <div class="notes-section-title">${emoji} ${header}</div>
          ${plainLines}
          ${items ? `<ul>${items}</ul>` : ''}
        </div>`;
      }
    }

    // Plain paragraph
    return `<p class="notes-para">${block.replace(/\n/g, '<br>')}</p>`;
  }).join('');
}

function switchModalTab(btn, panel) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.modal-panel').forEach(p => p.setAttribute('hidden', ''));
  document.getElementById('modalPanel' + panel.charAt(0).toUpperCase() + panel.slice(1))
    .removeAttribute('hidden');
}

function closeLessonModal(e) {
  document.getElementById('lessonViewer').classList.remove('open');
  document.body.style.overflow = '';
}

function markLessonDone() {
  if (!currentLesson) return;
  const key = `${currentLesson.courseId}-${currentLesson.level}-${currentLesson.id}`;
  completedLessons[key] = true;
  saveCompletedLessons(currentLesson.courseId, completedLessons);
  renderCurriculum(courseData, currentLevel);
  updateProgress();
  // Update button to show completed state
  const btn = document.getElementById('lvCompleteBtn');
  btn.innerHTML = '<i class="fas fa-check-double"></i> Completed';
  btn.classList.add('done');
}

function copyCode() {
  const code = document.getElementById('modalCode');
  if (!code) return;
  navigator.clipboard.writeText(code.textContent).then(() => {
    const btn = document.querySelector('.lv-copy-btn');
    if (!btn) return;
    btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-copy"></i> Copy';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ── Progress ──────────────────────────────────────
function updateProgress() {
  if (!courseData) return;
  const totalLessons = courseData.curriculum.reduce((acc, s) => acc + s.lessons.length, 0);
  const doneCount = Object.keys(completedLessons).filter(k => k.startsWith(courseData.id + '-')).length;
  const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;

  document.getElementById('progressPct').textContent = `${pct}%`;
  document.getElementById('progressLessons').textContent = `${doneCount} of ${totalLessons} lessons done`;

  // Ring: circumference = 2 * π * 42 ≈ 264
  const circumference = 264;
  const offset = circumference - (pct / 100) * circumference;
  document.getElementById('progressRing').style.strokeDashoffset = offset;

  // Save global progress for homepage cards
  const allProgress = JSON.parse(localStorage.getItem('cl-progress') || '{}');
  allProgress[courseData.id] = pct;
  localStorage.setItem('cl-progress', JSON.stringify(allProgress));
}

function getCompletedLessons(courseId) {
  try {
    return JSON.parse(localStorage.getItem(`cl-done-${courseId}`) || '{}');
  } catch { return {}; }
}
function saveCompletedLessons(courseId, data) {
  localStorage.setItem(`cl-done-${courseId}`, JSON.stringify(data));
}

// ── Helpers ───────────────────────────────────────
function scrollToLesson() {
  const el = document.getElementById('curriculumSection');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showError(msg) {
  document.getElementById('heroTitle').textContent = 'Course Not Found';
  document.getElementById('heroDesc').innerHTML = msg;
}

// Keyboard: Escape closes modal
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLessonModal({ target: document.getElementById('lessonModal') });
});
