/**
 * ============================================================================
 * IELTS STUDY APP - MAIN APPLICATION
 * ============================================================================
 * Single-page application with no external dependencies beyond CDN libraries.
 * All logic contained in this file for easy maintenance.
 * ============================================================================
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================
const AppState = {
  currentView: 'dashboard',
  currentQuiz: null,
  currentQuestion: 0,
  quizAnswers: [],
  quizStartTime: null,
  timerInterval: null,
  recordingInterval: null,
  recordingSeconds: 0,
  mediaRecorder: null,
  audioChunks: [],
  darkMode: false,

  // User progress data (persisted to localStorage)
  userData: {
    streak: 0,
    lastActive: null,
    totalStudyTime: 0,
    quizzesCompleted: [],
    vocabulary: {
      known: [],
      learning: [],
      mastered: []
    },
    badges: [],
    writingChecks: [],
    speakingRecords: []
  }
};

// ============================================================================
// LOCAL STORAGE HELPERS
// ============================================================================
const Storage = {
  KEYS: {
    USER_DATA: 'ielts_user_data',
    DARK_MODE: 'ielts_dark_mode',
    VOCAB_PROGRESS: 'ielts_vocab_progress'
  },

  save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  },

  load(key, defaultValue = null) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.warn('Storage load failed:', e);
      return defaultValue;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  exportAll() {
    const data = {
      userData: this.load(this.KEYS.USER_DATA, AppState.userData),
      darkMode: this.load(this.KEYS.DARK_MODE, false),
      vocabProgress: this.load(this.KEYS.VOCAB_PROGRESS, {}),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importAll(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.userData) this.save(this.KEYS.USER_DATA, data.userData);
          if (data.darkMode !== undefined) this.save(this.KEYS.DARK_MODE, data.darkMode);
          if (data.vocabProgress) this.save(this.KEYS.VOCAB_PROGRESS, data.vocabProgress);
          resolve(true);
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsText(file);
    });
  },

  resetAll() {
    localStorage.removeItem(this.KEYS.USER_DATA);
    localStorage.removeItem(this.KEYS.DARK_MODE);
    localStorage.removeItem(this.KEYS.VOCAB_PROGRESS);
    location.reload();
  }
};

// ============================================================================
// INITIALIZATION
// ============================================================================
function initApp() {
  // Load user data
  const saved = Storage.load(Storage.KEYS.USER_DATA, null);
  if (saved) {
    AppState.userData = { ...AppState.userData, ...saved };
  }

  // Load dark mode
  AppState.darkMode = Storage.load(Storage.KEYS.DARK_MODE, false);
  if (AppState.darkMode) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  // Update streak
  updateStreak();

  // Setup navigation
  setupNavigation();

  // Setup mobile menu
  setupMobileMenu();

  // Render initial view
  navigateTo('dashboard');

  // Update active nav
  updateActiveNav('dashboard');
}

function updateStreak() {
  const today = new Date().toDateString();
  const lastActive = AppState.userData.lastActive;

  if (!lastActive) {
    AppState.userData.streak = 0;
  } else {
    const lastDate = new Date(lastActive);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastDate.toDateString() === today) {
      // Already active today, streak unchanged
    } else if (lastDate.toDateString() === yesterday.toDateString()) {
      AppState.userData.streak += 1;
    } else {
      AppState.userData.streak = 1; // Reset but count today
    }
  }

  AppState.userData.lastActive = today;
  Storage.save(Storage.KEYS.USER_DATA, AppState.userData);
}

function recordActivity(seconds = 0) {
  AppState.userData.totalStudyTime += seconds;
  AppState.userData.lastActive = new Date().toDateString();
  Storage.save(Storage.KEYS.USER_DATA, AppState.userData);
  checkBadges();
}

// ============================================================================
// ROUTER / NAVIGATION
// ============================================================================
function navigateTo(view, params = {}) {
  AppState.currentView = view;
  const container = document.getElementById('main-content');

  // Clear any running timers
  clearInterval(AppState.timerInterval);
  clearInterval(AppState.recordingInterval);

  // Render the appropriate view
  switch(view) {
    case 'dashboard':
      container.innerHTML = renderDashboard();
      initDashboard();
      break;
    case 'listening':
      container.innerHTML = renderListening(params);
      break;
    case 'reading':
      container.innerHTML = renderReading(params);
      break;
    case 'writing':
      container.innerHTML = renderWriting(params);
      break;
    case 'speaking':
      container.innerHTML = renderSpeaking(params);
      break;
    case 'vocabulary':
      container.innerHTML = renderVocabulary(params);
      initVocabulary();
      break;
    case 'quizzes':
      container.innerHTML = renderQuizzes(params);
      break;
    case 'quiz-play':
      container.innerHTML = renderQuizPlay(params);
      initQuizPlay();
      break;
    case 'quiz-result':
      container.innerHTML = renderQuizResult(params);
      initQuizResult();
      break;
    case 'progress':
      container.innerHTML = renderProgress();
      initProgress();
      break;
    case 'settings':
      container.innerHTML = renderSettings();
      initSettings();
      break;
    default:
      container.innerHTML = renderDashboard();
      initDashboard();
  }

  // Scroll to top
  window.scrollTo(0, 0);
  updateActiveNav(view);
}

function setupNavigation() {
  // Desktop nav links
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const view = link.getAttribute('data-nav');
      navigateTo(view);
    });
  });

  // Mobile bottom nav
  document.querySelectorAll('[data-mobile-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const view = link.getAttribute('data-mobile-nav');
      navigateTo(view);
    });
  });
}

function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

function updateActiveNav(view) {
  document.querySelectorAll('[data-nav], [data-mobile-nav]').forEach(el => {
    el.classList.remove('active', 'text-sky-500', 'dark:text-sky-400');
    const elView = el.getAttribute('data-nav') || el.getAttribute('data-mobile-nav');
    if (elView === view) {
      el.classList.add('active', 'text-sky-500', 'dark:text-sky-400');
    }
  });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function calculateBandScore(percentage) {
  // IELTS band score mapping from percentage
  if (percentage >= 95) return 9.0;
  if (percentage >= 90) return 8.5;
  if (percentage >= 85) return 8.0;
  if (percentage >= 80) return 7.5;
  if (percentage >= 75) return 7.0;
  if (percentage >= 70) return 6.5;
  if (percentage >= 65) return 6.0;
  if (percentage >= 60) return 5.5;
  if (percentage >= 55) return 5.0;
  if (percentage >= 50) return 4.5;
  if (percentage >= 40) return 4.0;
  if (percentage >= 30) return 3.5;
  if (percentage >= 20) return 3.0;
  return 2.0;
}

function getBandDescription(band) {
  if (band >= 9) return "Expert User";
  if (band >= 8) return "Very Good User";
  if (band >= 7) return "Good User";
  if (band >= 6) return "Competent User";
  if (band >= 5) return "Modest User";
  if (band >= 4) return "Limited User";
  return "Intermittent User";
}

function checkBadges() {
  const newBadges = [];
  AppData.badges.forEach(badge => {
    if (!AppState.userData.badges.includes(badge.id)) {
      try {
        if (badge.condition(AppState.userData)) {
          AppState.userData.badges.push(badge.id);
          newBadges.push(badge);
        }
      } catch (e) {
        console.warn('Badge check error:', e);
      }
    }
  });

  if (newBadges.length > 0) {
    Storage.save(Storage.KEYS.USER_DATA, AppState.userData);
    showBadgeNotification(newBadges);
  }
}

function showBadgeNotification(badges) {
  badges.forEach((badge, i) => {
    setTimeout(() => {
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 z-50 bg-gradient-to-r from-sky-500 to-teal-500 text-white px-6 py-4 rounded-xl shadow-lg transform translate-x-full transition-transform duration-500 flex items-center gap-3';
      toast.innerHTML = `<span class="text-2xl">${badge.icon}</span><div><div class="font-bold">Badge Unlocked!</div><div class="text-sm opacity-90">${badge.name} - ${badge.description}</div></div>`;
      document.body.appendChild(toast);

      setTimeout(() => toast.classList.remove('translate-x-full'), 100);
      setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => toast.remove(), 500);
      }, 4000);
    }, i * 600);
  });
}

// ============================================================================
// CONFETTI ANIMATION
// ============================================================================
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#0ea5e9', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#22c55e', '#ec4899'];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;

    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;

      if (p.y < canvas.height) {
        active = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    frame++;
    if (active && frame < 180) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

// ============================================================================
// DASHBOARD RENDERER
// ============================================================================
function renderDashboard() {
  const totalVocab = AppData.vocabulary.length;
  const knownVocab = AppState.userData.vocabulary.known.length;
  const vocabProgress = totalVocab > 0 ? Math.round((knownVocab / totalVocab) * 100) : 0;
  const totalQuizzes = AppState.userData.quizzesCompleted.length;
  const avgScore = totalQuizzes > 0 
    ? Math.round(AppState.userData.quizzesCompleted.reduce((a, b) => a + b.score, 0) / totalQuizzes)
    : 0;
  const recentQuizzes = [...AppState.userData.quizzesCompleted].slice(-3).reverse();

  return `<div class="page-section max-w-6xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Welcome back!</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Ready to boost your IELTS score today?</p></div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 stagger-children">
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-sm mb-1" style="color: var(--text-secondary)">Study Streak</div>
          <div class="text-3xl font-bold" style="color: var(--primary)">${AppState.userData.streak} 🔥</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">days in a row</div></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-sm mb-1" style="color: var(--text-secondary)">Quizzes Done</div>
          <div class="text-3xl font-bold" style="color: var(--accent)">${totalQuizzes}</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">completed</div></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-sm mb-1" style="color: var(--text-secondary)">Avg Score</div>
          <div class="text-3xl font-bold" style="color: var(--success)">${avgScore}%</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">across all quizzes</div></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-sm mb-1" style="color: var(--text-secondary)">Vocabulary</div>
          <div class="text-3xl font-bold" style="color: #8b5cf6">${knownVocab}/${totalVocab}</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">words learned</div></div></div>
      <div class="rounded-2xl p-6 mb-8 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold" style="color: var(--text)">Overall Progress</h2>
          <span class="text-lg font-bold" style="color: var(--primary)">${vocabProgress}%</span></div>
        <div class="w-full h-3 rounded-full overflow-hidden" style="background: var(--border)">
          <div class="h-full rounded-full transition-all duration-1000" style="width: ${vocabProgress}%; background: linear-gradient(90deg, var(--primary), var(--accent))"></div></div>
        <p class="text-sm mt-3" style="color: var(--text-secondary)">Based on vocabulary mastery and quiz performance</p></div>
      <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Quick Practice</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger-children">
        <button onclick="navigateTo('quizzes')" class="group rounded-2xl p-5 text-left transition-all hover:scale-[1.02] shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3" style="background: rgba(14,165,233,0.1)">🎯</div>
          <h3 class="font-bold mb-1" style="color: var(--text)">Take a Quiz</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Test your knowledge</p></button>
        <button onclick="navigateTo('vocabulary')" class="group rounded-2xl p-5 text-left transition-all hover:scale-[1.02] shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3" style="background: rgba(139,92,246,0.1)">📚</div>
          <h3 class="font-bold mb-1" style="color: var(--text)">Flashcards</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Learn new words</p></button>
        <button onclick="navigateTo('reading')" class="group rounded-2xl p-5 text-left transition-all hover:scale-[1.02] shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3" style="background: rgba(34,197,94,0.1)">📖</div>
          <h3 class="font-bold mb-1" style="color: var(--text)">Reading</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Practice passages</p></button>
        <button onclick="navigateTo('listening')" class="group rounded-2xl p-5 text-left transition-all hover:scale-[1.02] shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3" style="background: rgba(245,158,11,0.1)">🎧</div>
          <h3 class="font-bold mb-1" style="color: var(--text)">Listening</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Audio practice</p></button></div>
      ${recentQuizzes.length > 0 ? `<div class="rounded-2xl p-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Recent Activity</h2>
        <div class="space-y-3">${recentQuizzes.map(q => `
          <div class="flex items-center justify-between p-3 rounded-xl" style="background: var(--bg)">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style="background: rgba(14,165,233,0.1)">📝</div>
              <div><div class="font-medium" style="color: var(--text)">${q.category} Quiz</div>
              <div class="text-xs" style="color: var(--text-secondary)">${new Date(q.date).toLocaleDateString()}</div></div></div>
            <div class="text-right"><div class="font-bold" style="color: ${q.score >= 80 ? 'var(--success)' : q.score >= 60 ? 'var(--warning)' : 'var(--error)'}">${q.score}%</div>
            <div class="text-xs" style="color: var(--text-secondary)">Band ${q.bandScore.toFixed(1)}</div></div></div>`).join('')}</div></div>` : ''}
      <div class="mt-8 rounded-2xl p-6 shadow-sm" style="background: linear-gradient(135deg, var(--primary), var(--accent)); color: white;">
        <h2 class="text-xl font-bold mb-2">Recommended for You</h2>
        <p class="mb-4 opacity-90">${getRecommendation()}</p>
        <button onclick="navigateTo('${getRecommendedView()}')" class="px-5 py-2.5 rounded-xl font-medium transition-all hover:scale-105" style="background: rgba(255,255,255,0.2); backdrop-filter: blur(10px)">Start Now →</button></div></div>`;
}

function initDashboard() {}
function getRecommendation() {
  const k = AppState.userData.vocabulary.known.length;
  const q = AppState.userData.quizzesCompleted.length;
  if (k < 20) return "Build your vocabulary foundation with flashcards. Strong vocabulary is key to a high IELTS score.";
  if (q < 5) return "Take more quizzes to identify your weak areas. Practice makes perfect!";
  if (AppState.userData.streak < 3) return "Keep your streak going! Consistent daily practice is the fastest way to improve.";
  return "You're doing great! Try a reading passage or writing task to challenge yourself further.";
}
function getRecommendedView() {
  const k = AppState.userData.vocabulary.known.length;
  const q = AppState.userData.quizzesCompleted.length;
  if (k < 20) return 'vocabulary';
  if (q < 5) return 'quizzes';
  return 'reading';
}

// ============================================================================
// QUIZZES HUB
// ============================================================================
function renderQuizzes() {
  const categories = [
    { key: 'vocabulary', name: 'Vocabulary', icon: '📚', color: 'bg-purple-500', count: AppData.quizzes.vocabulary.length },
    { key: 'grammar', name: 'Grammar', icon: '✏️', color: 'bg-orange-500', count: AppData.quizzes.grammar.length },
    { key: 'reading', name: 'Reading', icon: '📖', color: 'bg-green-500', count: AppData.quizzes.reading.length },
    { key: 'listening', name: 'Listening', icon: '🎧', color: 'bg-amber-500', count: AppData.quizzes.listening.length },
    { key: 'general', name: 'General IELTS', icon: '🌍', color: 'bg-sky-500', count: AppData.quizzes.general.length }
  ];
  return `<div class="page-section max-w-6xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Quiz Hub</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Choose a category and difficulty to start practicing</p></div>
      <div class="flex flex-wrap gap-2 mb-8">
        <button onclick="filterQuizzes('all')" class="difficulty-btn px-4 py-2 rounded-full text-sm font-medium transition-all active" data-diff="all" style="background: var(--primary); color: white;">All Levels</button>
        <button onclick="filterQuizzes('easy')" class="difficulty-btn px-4 py-2 rounded-full text-sm font-medium transition-all" data-diff="easy" style="background: var(--surface); color: var(--text); border: 1px solid var(--border);">Easy</button>
        <button onclick="filterQuizzes('medium')" class="difficulty-btn px-4 py-2 rounded-full text-sm font-medium transition-all" data-diff="medium" style="background: var(--surface); color: var(--text); border: 1px solid var(--border);">Medium</button>
        <button onclick="filterQuizzes('hard')" class="difficulty-btn px-4 py-2 rounded-full text-sm font-medium transition-all" data-diff="hard" style="background: var(--surface); color: var(--text); border: 1px solid var(--border);">Hard</button></div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children" id="quiz-categories">
        ${categories.map(cat => {
          const completed = AppState.userData.quizzesCompleted.filter(q => q.category === cat.key).length;
          return `<div class="quiz-category-card rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="startQuiz('${cat.key}')">
            <div class="flex items-start justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl" style="background: rgba(14,165,233,0.1)">${cat.icon}</div>
              <span class="text-sm px-3 py-1 rounded-full" style="background: var(--bg); color: var(--text-secondary)">${cat.count} questions</span></div>
            <h3 class="text-xl font-bold mb-2" style="color: var(--text)">${cat.name}</h3>
            <p class="text-sm mb-4" style="color: var(--text-secondary)">${getCatDesc(cat.key)}</p>
            <div class="flex items-center justify-between">
              <span class="text-sm" style="color: var(--text-secondary)">${completed} completed</span>
              <span class="text-sm font-medium" style="color: var(--primary)">Start →</span></div></div>`;
        }).join('')}</div>
      <h2 class="text-xl font-bold mt-10 mb-4" style="color: var(--text)">Reading Passages</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
        ${AppData.readingPassages.map(p => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="startReadingQuiz('${p.id}')">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-1 rounded text-xs font-medium" style="background: var(--bg); color: var(--text-secondary)">${p.category}</span>
              <span class="px-2 py-1 rounded text-xs font-medium capitalize" style="background: var(--bg); color: var(--text-secondary)">${p.difficulty}</span></div>
            <h3 class="text-lg font-bold mb-2" style="color: var(--text)">${p.title}</h3>
            <p class="text-sm" style="color: var(--text-secondary)">${p.questions.length} questions</p></div>`).join('')}</div>
      <h2 class="text-xl font-bold mt-10 mb-4" style="color: var(--text)">Listening Sections</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
        ${AppData.listeningSections.map(s => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="startListeningQuiz('${s.id}')">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-1 rounded text-xs font-medium" style="background: var(--bg); color: var(--text-secondary)">${s.category}</span>
              <span class="px-2 py-1 rounded text-xs font-medium capitalize" style="background: var(--bg); color: var(--text-secondary)">${s.difficulty}</span></div>
            <h3 class="text-lg font-bold mb-2" style="color: var(--text)">${s.title}</h3>
            <p class="text-sm" style="color: var(--text-secondary)">${s.questions.length} questions • Transcript-based</p></div>`).join('')}</div></div>`;
}

function getCatDesc(key) {
  const d = { vocabulary: 'Test your knowledge of high-frequency IELTS academic words.', grammar: 'Practice essential grammar rules for IELTS writing and speaking.', reading: 'Master True/False/Not Given, matching, and comprehension questions.', listening: 'Improve your ability to catch details and understand contexts.', general: 'Learn about the IELTS exam format, scoring, and strategies.' };
  return d[key] || '';
}
function filterQuizzes(difficulty) {
  document.querySelectorAll('.difficulty-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-diff') === difficulty;
    btn.style.background = isActive ? 'var(--primary)' : 'var(--surface)';
    btn.style.color = isActive ? 'white' : 'var(--text)';
    btn.style.borderColor = isActive ? 'var(--primary)' : 'var(--border)';
  });
  AppState.quizDifficulty = difficulty;
}

// ============================================================================
// QUIZ PLAY ENGINE
// ============================================================================
function startQuiz(category, difficulty) {
  const diff = AppState.quizDifficulty || difficulty || 'all';
  let questions = AppData.quizzes[category] || [];
  if (diff !== 'all') questions = questions.filter(q => q.difficulty === diff);
  if (questions.length === 0) questions = AppData.quizzes[category] || [];
  questions = shuffleArray(questions).slice(0, 10);
  AppState.currentQuiz = { category: category, questions: questions, totalQuestions: questions.length, difficulty: diff };
  AppState.currentQuestion = 0;
  AppState.quizAnswers = [];
  AppState.quizStartTime = Date.now();
  navigateTo('quiz-play', { category });
}
function startReadingQuiz(passageId) {
  const passage = AppData.readingPassages.find(p => p.id === passageId);
  if (!passage) return;
  AppState.currentQuiz = { category: 'reading', passageId: passageId, passageTitle: passage.title, questions: passage.questions.map(q => ({...q, difficulty: passage.difficulty})), totalQuestions: passage.questions.length, isPassageQuiz: true };
  AppState.currentQuestion = 0; AppState.quizAnswers = []; AppState.quizStartTime = Date.now();
  navigateTo('quiz-play', { passageId });
}
function startListeningQuiz(sectionId) {
  const section = AppData.listeningSections.find(s => s.id === sectionId);
  if (!section) return;
  AppState.currentQuiz = { category: 'listening', sectionId: sectionId, sectionTitle: section.title, questions: section.questions.map(q => ({...q, difficulty: section.difficulty})), totalQuestions: section.questions.length, isListeningQuiz: true };
  AppState.currentQuestion = 0; AppState.quizAnswers = []; AppState.quizStartTime = Date.now();
  navigateTo('quiz-play', { sectionId });
}

function renderQuizPlay() {
  const quiz = AppState.currentQuiz;
  if (!quiz) { navigateTo('quizzes'); return ''; }
  const q = quiz.questions[AppState.currentQuestion];
  const progress = ((AppState.currentQuestion + 1) / quiz.totalQuestions) * 100;
  const timeElapsed = Math.floor((Date.now() - AppState.quizStartTime) / 1000);

  let passageHtml = '';
  if (quiz.isPassageQuiz) {
    const passage = AppData.readingPassages.find(p => p.id === quiz.passageId);
    if (passage && AppState.currentQuestion === 0) {
      passageHtml = `<div class="rounded-xl p-5 mb-6 reading-text" style="background: var(--bg); border: 1px solid var(--border)">
        <h3 class="font-bold text-lg mb-3" style="color: var(--text)">${passage.title}</h3>
        <div style="color: var(--text)">${passage.text.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div></div>`;
    }
  }
  let transcriptHtml = '';
  if (quiz.isListeningQuiz) {
    const section = AppData.listeningSections.find(s => s.id === quiz.sectionId);
    if (section && AppState.currentQuestion === 0) {
      transcriptHtml = `<div class="rounded-xl p-5 mb-6" style="background: var(--bg); border: 1px solid var(--border)">
        <div class="flex items-center gap-2 mb-3"><span class="text-2xl">🎧</span><h3 class="font-bold text-lg" style="color: var(--text)">${section.title}</h3></div>
        <div class="p-4 rounded-lg text-sm leading-relaxed" style="background: var(--surface); color: var(--text)">${section.transcript.replace(/\n/g, '<br>')}</div>
        <p class="text-xs mt-2" style="color: var(--text-secondary)">[In a real app with audio files, you would listen to this section]</p></div>`;
    }
  }

  let questionHtml = '';
  const optLabels = ['A','B','C','D'];
  if (q.type === 'multiple' || q.type === 'fillblank' || q.type === 'matching') {
    questionHtml = `<div class="space-y-3">${q.options.map((opt, i) => `
      <div class="quiz-option rounded-xl p-4 flex items-center gap-3" data-idx="${i}" onclick="selectAnswer(${i})">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style="background: var(--bg); color: var(--text)">${optLabels[i]}</div>
        <span style="color: var(--text)">${opt}</span></div>`).join('')}</div>`;
  } else if (q.type === 'tfng') {
    questionHtml = `<div class="space-y-3">${q.options.map((opt, i) => `
      <div class="quiz-option rounded-xl p-4 flex items-center gap-3" data-idx="${i}" onclick="selectAnswer(${i})">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style="background: var(--bg); color: var(--text)">${i + 1}</div>
        <span style="color: var(--text)">${opt}</span></div>`).join('')}</div>`;
  }

  return `<div class="page-section max-w-3xl mx-auto px-4 py-6">
      <div class="flex items-center justify-between mb-6">
        <button onclick="navigateTo('quizzes')" class="flex items-center gap-2 text-sm font-medium" style="color: var(--text-secondary)">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>Back</button>
        <div class="flex items-center gap-4">
          <div class="timer-display text-lg font-mono font-bold" style="color: var(--primary)" id="quiz-timer">${formatTime(timeElapsed)}</div>
          <span class="text-sm" style="color: var(--text-secondary)">${AppState.currentQuestion + 1} / ${quiz.totalQuestions}</span></div></div>
      <div class="w-full h-2 rounded-full mb-8 overflow-hidden" style="background: var(--border)">
        <div class="h-full rounded-full transition-all duration-500" style="width: ${progress}%; background: linear-gradient(90deg, var(--primary), var(--accent))"></div></div>
      ${passageHtml}${transcriptHtml}
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center gap-2 mb-4">
          <span class="px-2 py-1 rounded text-xs font-medium capitalize" style="background: var(--bg); color: var(--text-secondary)">${q.difficulty}</span>
          <span class="px-2 py-1 rounded text-xs font-medium" style="background: var(--bg); color: var(--text-secondary)">${q.type}</span></div>
        <h2 class="text-xl font-bold mb-6" style="color: var(--text)">${q.question}</h2>
        ${questionHtml}</div>
      <div class="flex justify-between">
        <button onclick="prevQuestion()" class="px-5 py-3 rounded-xl font-medium ${AppState.currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : ''}" style="background: var(--bg); color: var(--text); border: 1px solid var(--border)" ${AppState.currentQuestion === 0 ? 'disabled' : ''}>Previous</button>
        <button onclick="nextQuestion()" id="next-btn" class="px-5 py-3 rounded-xl font-medium text-white opacity-50 cursor-not-allowed" style="background: var(--primary)" disabled>${AppState.currentQuestion === quiz.totalQuestions - 1 ? 'Finish' : 'Next'}</button></div>
      <div id="explanation-box" class="hidden rounded-xl p-5 mt-4" style="background: var(--bg); border: 1px solid var(--border)">
        <div class="font-bold mb-2" style="color: var(--text)">Explanation</div>
        <p style="color: var(--text-secondary)">${q.explanation}</p></div></div>`;
}

function initQuizPlay() {
  AppState.timerInterval = setInterval(() => {
    const timerEl = document.getElementById('quiz-timer');
    if (timerEl) {
      const elapsed = Math.floor((Date.now() - AppState.quizStartTime) / 1000);
      timerEl.textContent = formatTime(elapsed);
    }
  }, 1000);
  const saved = AppState.quizAnswers[AppState.currentQuestion];
  if (saved !== undefined) selectAnswer(saved, false);
}

function selectAnswer(index, autoAdvance) {
  autoAdvance = autoAdvance !== false;
  AppState.quizAnswers[AppState.currentQuestion] = index;
  document.querySelectorAll('.quiz-option').forEach((el, i) => {
    el.classList.remove('selected');
    if (i === index) el.classList.add('selected');
  });
  const nextBtn = document.getElementById('next-btn');
  if (nextBtn) { nextBtn.disabled = false; nextBtn.classList.remove('opacity-50', 'cursor-not-allowed'); }
  const q = AppState.currentQuiz.questions[AppState.currentQuestion];
  const expBox = document.getElementById('explanation-box');
  if (expBox) {
    expBox.classList.remove('hidden');
    const isCorrect = index === q.answer;
    const correctLabel = q.type === 'tfng' ? q.options[q.answer] : String.fromCharCode(65 + q.answer) + '. ' + q.options[q.answer];
    expBox.innerHTML = `<div class="font-bold mb-2 ${isCorrect ? 'text-green-500' : 'text-red-500'}">${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</div>
      <p style="color: var(--text-secondary)">${q.explanation}</p>
      <div class="mt-2 text-sm" style="color: var(--text-secondary)">Correct answer: ${correctLabel}</div>`;
  }
  if (autoAdvance) {
    setTimeout(() => {
      if (AppState.currentQuestion < AppState.currentQuiz.totalQuestions - 1) nextQuestion();
    }, 1500);
  }
}

function nextQuestion() {
  if (AppState.currentQuestion < AppState.currentQuiz.totalQuestions - 1) {
    AppState.currentQuestion++;
    navigateTo('quiz-play');
  } else {
    finishQuiz();
  }
}
function prevQuestion() {
  if (AppState.currentQuestion > 0) { AppState.currentQuestion--; navigateTo('quiz-play'); }
}

function finishQuiz() {
  clearInterval(AppState.timerInterval);
  const quiz = AppState.currentQuiz;
  let correct = 0;
  quiz.questions.forEach((q, i) => { if (AppState.quizAnswers[i] === q.answer) correct++; });
  const score = Math.round((correct / quiz.totalQuestions) * 100);
  const bandScore = calculateBandScore(score);
  const timeTaken = Math.floor((Date.now() - AppState.quizStartTime) / 1000);
  const result = { category: quiz.category, score: score, bandScore: bandScore, totalQuestions: quiz.totalQuestions, correctAnswers: correct, timeTaken: timeTaken, date: new Date().toISOString() };
  AppState.userData.quizzesCompleted.push(result);
  AppState.userData.totalStudyTime += timeTaken;
  Storage.save(Storage.KEYS.USER_DATA, AppState.userData);
  recordActivity(0);
  navigateTo('quiz-result', { result });
}

function renderQuizResult(params) {
  const result = params.result || AppState.userData.quizzesCompleted[AppState.userData.quizzesCompleted.length - 1];
  if (!result) { navigateTo('quizzes'); return ''; }
  const isHighScore = result.score >= 80;
  return `<div class="page-section max-w-2xl mx-auto px-4 py-10 text-center">
      ${isHighScore ? '<canvas id="confetti-canvas"></canvas>' : ''}
      <div class="mb-6">
        <div class="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-5xl mb-4 ${isHighScore ? 'badge-glow' : ''}" style="background: ${isHighScore ? 'linear-gradient(135deg, var(--success), var(--accent))' : 'var(--bg)'}">
          ${isHighScore ? '🎉' : result.score >= 60 ? '👍' : '💪'}</div>
        <h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Quiz Complete!</h1>
        <p class="text-lg" style="color: var(--text-secondary)">${result.category.charAt(0).toUpperCase() + result.category.slice(1)} Quiz</p></div>
      <div class="rounded-2xl p-8 mb-8 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="grid grid-cols-3 gap-4 mb-6">
          <div><div class="text-3xl font-bold" style="color: var(--primary)">${result.score}%</div><div class="text-sm" style="color: var(--text-secondary)">Score</div></div>
          <div><div class="text-3xl font-bold" style="color: var(--accent)">${result.bandScore.toFixed(1)}</div><div class="text-sm" style="color: var(--text-secondary)">Est. Band</div></div>
          <div><div class="text-3xl font-bold" style="color: var(--text)">${result.correctAnswers}/${result.totalQuestions}</div><div class="text-sm" style="color: var(--text-secondary)">Correct</div></div></div>
        <div class="w-full h-3 rounded-full overflow-hidden mb-2" style="background: var(--border)">
          <div class="h-full rounded-full" style="width: ${result.score}%; background: linear-gradient(90deg, var(--primary), var(--accent))"></div></div>
        <p class="text-sm" style="color: var(--text-secondary)">${getBandDescription(result.bandScore)}</p></div>
      <div class="flex flex-wrap justify-center gap-3">
        <button onclick="navigateTo('quizzes')" class="px-6 py-3 rounded-xl font-medium text-white" style="background: var(--primary)">Take Another Quiz</button>
        <button onclick="navigateTo('progress')" class="px-6 py-3 rounded-xl font-medium" style="background: var(--bg); color: var(--text); border: 1px solid var(--border)">View Progress</button></div></div>`;
}

function initQuizResult() {
  const result = AppState.userData.quizzesCompleted[AppState.userData.quizzesCompleted.length - 1];
  if (result && result.score >= 80) setTimeout(triggerConfetti, 300);
  checkBadges();
}

// ============================================================================
// VOCABULARY FLASHCARDS
// ============================================================================
function renderVocabulary(params) {
  const filter = (params && params.filter) || 'all';
  const cards = AppData.vocabulary.map((v, idx) => ({...v, index: idx}));
  let filtered = cards;
  if (filter === 'known') filtered = cards.filter(c => AppState.userData.vocabulary.known.includes(c.word));
  else if (filter === 'unknown') filtered = cards.filter(c => !AppState.userData.vocabulary.known.includes(c.word));
  const knownCount = AppState.userData.vocabulary.known.length;
  const totalCount = AppData.vocabulary.length;
  const progress = Math.round((knownCount / totalCount) * 100);

  return `<div class="page-section max-w-4xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Vocabulary Flashcards</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Master high-frequency IELTS academic words</p></div>
      <div class="rounded-2xl p-5 mb-8 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex justify-between items-center mb-3">
          <span class="font-medium" style="color: var(--text)">Progress</span>
          <span class="font-bold" style="color: var(--primary)">${knownCount}/${totalCount} (${progress}%)</span></div>
        <div class="w-full h-2 rounded-full overflow-hidden" style="background: var(--border)">
          <div class="h-full rounded-full transition-all" style="width: ${progress}%; background: linear-gradient(90deg, var(--primary), var(--accent))"></div></div></div>
      <div class="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button onclick="navigateTo('vocabulary', {filter: 'all'})" class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${filter === 'all' ? 'text-white' : ''}" style="background: ${filter === 'all' ? 'var(--primary)' : 'var(--surface)'}; color: ${filter === 'all' ? 'white' : 'var(--text)'}; border: 1px solid var(--border)">All Words</button>
        <button onclick="navigateTo('vocabulary', {filter: 'unknown'})" class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${filter === 'unknown' ? 'text-white' : ''}" style="background: ${filter === 'unknown' ? 'var(--primary)' : 'var(--surface)'}; color: ${filter === 'unknown' ? 'white' : 'var(--text)'}; border: 1px solid var(--border)">Learning (${totalCount - knownCount})</button>
        <button onclick="navigateTo('vocabulary', {filter: 'known'})" class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${filter === 'known' ? 'text-white' : ''}" style="background: ${filter === 'known' ? 'var(--primary)' : 'var(--surface)'}; color: ${filter === 'known' ? 'white' : 'var(--text)'}; border: 1px solid var(--border)">Known (${knownCount})</button></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        ${filtered.map(card => {
          const isKnown = AppState.userData.vocabulary.known.includes(card.word);
          const diffColor = card.difficulty === 'easy' ? 'var(--success)' : card.difficulty === 'medium' ? 'var(--warning)' : 'var(--error)';
          const diffBg = card.difficulty === 'easy' ? 'rgba(34,197,94,0.1)' : card.difficulty === 'medium' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)';
          return `<div>
            <div class="flip-card" id="card-${card.index}" onclick="flipCard(${card.index})">
              <div class="flip-card-inner">
                <div class="flip-card-front shadow-sm" style="background: var(--surface); border: 1px solid var(--border); cursor: pointer;">
                  <div class="px-2 py-1 rounded text-xs font-medium mb-3" style="background: var(--bg); color: var(--text-secondary)">${card.category}</div>
                  <h3 class="text-2xl font-bold mb-2" style="color: var(--text)">${card.word}</h3>
                  <div class="px-2 py-1 rounded text-xs capitalize" style="background: ${diffBg}; color: ${diffColor}">${card.difficulty}</div>
                  <div class="mt-4 text-xs" style="color: var(--text-secondary)">Tap to flip</div></div>
                <div class="flip-card-back shadow-sm" style="background: linear-gradient(135deg, var(--primary), var(--accent)); color: white; cursor: pointer;">
                  <h4 class="font-bold text-lg mb-2">${card.word}</h4>
                  <p class="text-sm mb-3 text-center leading-relaxed opacity-95">${card.definition}</p>
                  <p class="text-xs italic opacity-80 text-center">"${card.example}"</p></div></div></div>
            <div class="flex justify-center gap-2 -mt-2 mb-4">
              <button onclick="markVocab(${card.index}, true); event.stopPropagation();" class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${isKnown ? 'opacity-50' : 'hover:scale-105'}" style="background: var(--success); color: white;" ${isKnown ? 'disabled' : ''}>✓ Know it</button>
              <button onclick="markVocab(${card.index}, false); event.stopPropagation();" class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105" style="background: var(--bg); color: var(--text); border: 1px solid var(--border)">✗ Review</button></div></div>`;
        }).join('')}</div></div>`;
}

function initVocabulary() {}
function flipCard(index) {
  const card = document.getElementById(`card-${index}`);
  if (card) card.classList.toggle('flipped');
}
function markVocab(index, known) {
  const word = AppData.vocabulary[index].word;
  const knownList = AppState.userData.vocabulary.known;
  if (known) { if (!knownList.includes(word)) knownList.push(word); }
  else { const idx = knownList.indexOf(word); if (idx > -1) knownList.splice(idx, 1); }
  Storage.save(Storage.KEYS.USER_DATA, AppState.userData);
  checkBadges();
  navigateTo('vocabulary');
}

// ============================================================================
// READING PRACTICE
// ============================================================================
function renderReading(params) {
  const passageId = params && params.passageId;
  if (passageId) return renderReadingPassage(passageId);
  return `<div class="page-section max-w-5xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Reading Practice</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Academic passages with IELTS-style questions</p></div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
        ${AppData.readingPassages.map(p => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="navigateTo('reading', {passageId: '${p.id}'})">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-1 rounded text-xs font-medium" style="background: var(--bg); color: var(--text-secondary)">${p.category}</span>
              <span class="px-2 py-1 rounded text-xs font-medium capitalize" style="background: var(--bg); color: var(--text-secondary)">${p.difficulty}</span></div>
            <h3 class="text-lg font-bold mb-2" style="color: var(--text)">${p.title}</h3>
            <p class="text-sm mb-4" style="color: var(--text-secondary)">${p.text.substring(0, 120)}...</p>
            <div class="flex items-center justify-between">
              <span class="text-sm" style="color: var(--text-secondary)">${p.questions.length} questions</span>
              <span class="text-sm font-medium" style="color: var(--primary)">Start →</span></div></div>`).join('')}</div>
      <div class="mt-10 rounded-2xl p-6" style="background: linear-gradient(135deg, rgba(14,165,233,0.1), rgba(20,184,166,0.1)); border: 1px solid var(--border)">
        <h3 class="text-lg font-bold mb-3" style="color: var(--text)">📖 Reading Tips</h3>
        <ul class="space-y-2 text-sm" style="color: var(--text-secondary)">
          <li>• Skim the passage first to understand the general structure</li>
          <li>• For True/False/Not Given: the answer must match the writer's claims exactly</li>
          <li>• Look for synonyms and paraphrasing - IELTS rarely uses the same words</li>
          <li>• Don't spend too long on one question - move on and return later</li>
          <li>• Matching headings: focus on the main idea, not specific details</li></ul></div></div>`;
}

function renderReadingPassage(passageId) {
  const passage = AppData.readingPassages.find(p => p.id === passageId);
  if (!passage) return '';
  return `<div class="page-section max-w-4xl mx-auto px-4 py-6">
      <button onclick="navigateTo('reading')" class="flex items-center gap-2 text-sm font-medium mb-6" style="color: var(--text-secondary)">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>Back to Reading</button>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center gap-2 mb-4">
          <span class="px-3 py-1 rounded-full text-xs font-medium" style="background: var(--bg); color: var(--text-secondary)">${passage.category}</span>
          <span class="px-3 py-1 rounded-full text-xs font-medium capitalize" style="background: var(--bg); color: var(--text-secondary)">${passage.difficulty}</span></div>
        <h1 class="text-2xl font-bold mb-6" style="color: var(--text)">${passage.title}</h1>
        <div class="reading-text" style="color: var(--text)">${passage.text.split('\n\n').map(p => `<p class="mb-4 leading-relaxed">${p}</p>`).join('')}</div></div>
      <div class="flex justify-center mb-8">
        <button onclick="startReadingQuiz('${passage.id}')" class="px-8 py-4 rounded-xl font-bold text-white text-lg transition-all hover:scale-105" style="background: linear-gradient(135deg, var(--primary), var(--accent))">
          📝 Answer Questions (${passage.questions.length})</button></div></div>`;
}

// ============================================================================
// LISTENING PRACTICE
// ============================================================================
function renderListening(params) {
  const sectionId = params && params.sectionId;
  if (sectionId) return renderListeningSection(sectionId);
  return `<div class="page-section max-w-5xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Listening Practice</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Practice with transcripts and comprehension questions</p></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
        ${AppData.listeningSections.map(s => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="navigateTo('listening', {sectionId: '${s.id}'})">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style="background: rgba(245,158,11,0.1)">🎧</div>
              <div><h3 class="font-bold" style="color: var(--text)">${s.title}</h3>
              <div class="flex gap-2 mt-1">
                <span class="px-2 py-0.5 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">${s.category}</span>
                <span class="px-2 py-0.5 rounded text-xs capitalize" style="background: var(--bg); color: var(--text-secondary)">${s.difficulty}</span></div></div></div>
            <p class="text-sm mb-4" style="color: var(--text-secondary)">${s.transcript.substring(0, 100)}...</p>
            <div class="flex justify-between items-center">
              <span class="text-sm" style="color: var(--text-secondary)">${s.questions.length} questions</span>
              <span class="text-sm font-medium" style="color: var(--primary)">Practice →</span></div></div>`).join('')}</div>
      <div class="mt-10 rounded-2xl p-6" style="background: linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.1)); border: 1px solid var(--border)">
        <h3 class="text-lg font-bold mb-3" style="color: var(--text)">🎧 Listening Tips</h3>
        <ul class="space-y-2 text-sm" style="color: var(--text-secondary)">
          <li>• Read the questions before the audio starts - you have 30 seconds</li>
          <li>• Answers usually come in order - if you miss one, move on</li>
          <li>• Watch out for distractors - speakers often correct themselves</li>
          <li>• For maps/diagrams, follow the speaker's directions carefully</li>
          <li>• Check your spelling at the end - incorrect spelling loses marks</li></ul></div></div>`;
}

function renderListeningSection(sectionId) {
  const section = AppData.listeningSections.find(s => s.id === sectionId);
  if (!section) return '';
  return `<div class="page-section max-w-4xl mx-auto px-4 py-6">
      <button onclick="navigateTo('listening')" class="flex items-center gap-2 text-sm font-medium mb-6" style="color: var(--text-secondary)">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>Back to Listening</button>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style="background: rgba(245,158,11,0.1)">🎧</div>
          <div><h1 class="text-xl font-bold" style="color: var(--text)">${section.title}</h1>
          <div class="flex gap-2 mt-1">
            <span class="px-2 py-0.5 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">${section.category}</span>
            <span class="px-2 py-0.5 rounded text-xs capitalize" style="background: var(--bg); color: var(--text-secondary)">${section.difficulty}</span></div></div></div>
        <div class="rounded-xl p-5 mb-4" style="background: var(--bg); border: 1px solid var(--border)">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-sm font-bold" style="color: var(--text)">Transcript</span>
            <span class="px-2 py-0.5 rounded text-xs" style="background: var(--surface); color: var(--text-secondary)">Read while "listening"</span></div>
          <div class="text-sm leading-relaxed" style="color: var(--text)">${section.transcript.replace(/\n/g, '<br>')}</div></div>
        <button onclick="startListeningQuiz('${section.id}')" class="w-full py-3 rounded-xl font-bold text-white transition-all hover:scale-[1.02]" style="background: linear-gradient(135deg, var(--primary), var(--accent))">
          📝 Answer Questions (${section.questions.length})</button></div></div>`;
}

// ============================================================================
// WRITING PRACTICE
// ============================================================================
function renderWriting(params) {
  const taskId = params && params.taskId;
  const taskType = params && params.taskType;
  if (taskId) return renderWritingTask(taskId, taskType);
  return `<div class="page-section max-w-5xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Writing Practice</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Task 1 & Task 2 samples, templates, and strategies</p></div>
      <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Task 1: Report Writing</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 stagger-children">
        ${AppData.writingTasks.task1.map(t => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="navigateTo('writing', {taskId: '${t.id}', taskType: 'task1'})">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-1 rounded text-xs font-medium uppercase" style="background: var(--bg); color: var(--text-secondary)">${t.type}</span>
              <span class="px-2 py-1 rounded text-xs font-medium" style="background: rgba(34,197,94,0.1); color: var(--success)">Band ${t.bandScore}</span></div>
            <h3 class="font-bold mb-2" style="color: var(--text)">${t.title}</h3>
            <p class="text-sm" style="color: var(--text-secondary)">${t.prompt.substring(0, 80)}...</p></div>`).join('')}</div>
      <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Task 2: Essay Writing</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 stagger-children">
        ${AppData.writingTasks.task2.map(t => `
          <div class="rounded-2xl p-6 shadow-sm transition-all hover:scale-[1.02] cursor-pointer" style="background: var(--surface); border: 1px solid var(--border)" onclick="navigateTo('writing', {taskId: '${t.id}', taskType: 'task2'})">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-1 rounded text-xs font-medium uppercase" style="background: var(--bg); color: var(--text-secondary)">${t.type}</span>
              <span class="px-2 py-1 rounded text-xs font-medium" style="background: rgba(34,197,94,0.1); color: var(--success)">Band ${t.bandScore}</span></div>
            <h3 class="font-bold mb-2" style="color: var(--text)">${t.title}</h3>
            <p class="text-sm" style="color: var(--text-secondary)">${t.prompt.substring(0, 80)}...</p></div>`).join('')}</div>
      <div class="rounded-2xl p-6 mb-8" style="background: var(--surface); border: 1px solid var(--border)">
        <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Useful Templates</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div><h3 class="font-bold mb-2" style="color: var(--primary)">Task 1 - Overview</h3>
            <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${AppData.writingTasks.templates.task1.overview.map(t => `<li>• ${t}</li>`).join('')}</ul></div>
          <div><h3 class="font-bold mb-2" style="color: var(--primary)">Task 1 - Changes</h3>
            <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${AppData.writingTasks.templates.task1.changes.map(t => `<li>• ${t}</li>`).join('')}</ul></div>
          <div><h3 class="font-bold mb-2" style="color: var(--primary)">Task 2 - Introduction</h3>
            <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${AppData.writingTasks.templates.task2.introduction.map(t => `<li>• ${t}</li>`).join('')}</ul></div>
          <div><h3 class="font-bold mb-2" style="color: var(--primary)">Task 2 - Examples</h3>
            <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${AppData.writingTasks.templates.task2.examples.map(t => `<li>• ${t}</li>`).join('')}</ul></div></div></div>
      <div class="rounded-2xl p-6" style="background: linear-gradient(135deg, rgba(14,165,233,0.05), rgba(20,184,166,0.05)); border: 1px solid var(--border)">
        <h2 class="text-xl font-bold mb-4" style="color: var(--text)">✅ Self-Assessment Checklist</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm" style="color: var(--text)">
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Did I answer all parts of the question?</span></label>
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Did I write at least the minimum word count?</span></label>
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Did I use a range of vocabulary?</span></label>
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Did I use complex sentence structures?</span></label>
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Did I check my spelling and grammar?</span></label>
          <label class="flex items-center gap-3 p-3 rounded-xl cursor-pointer" style="background: var(--bg)">
            <input type="checkbox" class="w-5 h-5 rounded accent-sky-500"><span>Does each paragraph have a clear topic?</span></label></div></div></div>`;
}

function renderWritingTask(taskId, taskType) {
  const task = taskType === 'task1' ? AppData.writingTasks.task1.find(t => t.id === taskId) : AppData.writingTasks.task2.find(t => t.id === taskId);
  if (!task) return '';
  return `<div class="page-section max-w-4xl mx-auto px-4 py-6">
      <button onclick="navigateTo('writing')" class="flex items-center gap-2 text-sm font-medium mb-6" style="color: var(--text-secondary)">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>Back to Writing</button>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center gap-2 mb-4">
          <span class="px-3 py-1 rounded-full text-xs font-medium uppercase" style="background: var(--bg); color: var(--text-secondary)">${task.type}</span>
          <span class="px-3 py-1 rounded-full text-xs font-medium" style="background: rgba(34,197,94,0.1); color: var(--success)">Band ${task.bandScore}</span></div>
        <h1 class="text-2xl font-bold mb-4" style="color: var(--text)">${task.title}</h1>
        <div class="rounded-xl p-4 mb-6" style="background: var(--bg); border: 1px solid var(--border)">
          <p class="font-medium mb-2" style="color: var(--text)">Prompt:</p>
          <p class="leading-relaxed" style="color: var(--text-secondary)">${task.prompt.replace(/\n/g, '<br>')}</p></div>
        ${task.chartDescription ? `<div class="rounded-xl p-4 mb-6 text-sm italic" style="background: var(--bg); color: var(--text-secondary)">${task.chartDescription}</div>` : ''}</div>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <h2 class="text-lg font-bold mb-4" style="color: var(--text)">Sample Answer (Band ${task.bandScore})</h2>
        <div class="writing-sample text-sm leading-relaxed p-4 rounded-xl" style="background: var(--bg); color: var(--text)">${task.sampleAnswer.replace(/\n/g, '<br>')}</div></div>
      <div class="rounded-2xl p-6" style="background: linear-gradient(135deg, rgba(14,165,233,0.05), rgba(20,184,166,0.05)); border: 1px solid var(--border)">
        <h2 class="text-lg font-bold mb-3" style="color: var(--text)">Why this answer scored Band ${task.bandScore}</h2>
        <ul class="space-y-2">${task.keyFeatures.map(f => `<li class="flex items-start gap-2 text-sm" style="color: var(--text-secondary)"><span style="color: var(--success)">✓</span> ${f}</li>`).join('')}</ul></div>
      ${task.structure ? `<div class="rounded-2xl p-6 mt-6" style="background: var(--surface); border: 1px solid var(--border)">
        <h2 class="text-lg font-bold mb-3" style="color: var(--text)">Essay Structure</h2>
        <div class="space-y-2">${task.structure.map((s, i) => `
          <div class="flex items-center gap-3 p-3 rounded-xl" style="background: var(--bg)">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style="background: var(--primary); color: white">${i + 1}</div>
            <span class="text-sm" style="color: var(--text)">${s}</span></div>`).join('')}</div></div>` : ''}</div>`;
}

// ============================================================================
// SPEAKING PRACTICE
// ============================================================================
function renderSpeaking(params) {
  return `<div class="page-section max-w-5xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Speaking Practice</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Part 1, 2, and 3 questions with timer</p></div>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold" style="color: var(--text)">Part 1: Introduction</h2>
          <span class="px-3 py-1 rounded-full text-xs" style="background: var(--bg); color: var(--text-secondary)">4-5 minutes</span></div>
        <p class="text-sm mb-4" style="color: var(--text-secondary)">Answer questions about yourself, your hometown, work, studies, and interests.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${AppData.speakingQuestions.part1.slice(0, 3).map(t => `
            <div class="rounded-xl p-4" style="background: var(--bg); border: 1px solid var(--border)">
              <div class="font-medium mb-2" style="color: var(--primary)">${t.topic}</div>
              <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${t.questions.slice(0, 2).map(q => `<li>• ${q}</li>`).join('')}</ul></div>`).join('')}</div></div>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold" style="color: var(--text)">Part 2: Long Turn (Cue Card)</h2>
          <span class="px-3 py-1 rounded-full text-xs" style="background: var(--bg); color: var(--text-secondary)">3-4 minutes</span></div>
        <p class="text-sm mb-4" style="color: var(--text-secondary)">Speak for 1-2 minutes on a given topic. You have 1 minute to prepare.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${AppData.speakingQuestions.part2.slice(0, 2).map(c => `
            <div class="rounded-xl p-5 cursor-pointer transition-all hover:scale-[1.01]" style="background: var(--bg); border: 1px solid var(--border)" onclick="startSpeakingPractice('${c.id}')">
              <h3 class="font-bold mb-2" style="color: var(--text)">${c.title}</h3>
              <div class="text-sm whitespace-pre-line" style="color: var(--text-secondary)">${c.cueCard.replace(/\n/g, '<br>')}</div>
              <div class="mt-3 flex items-center gap-2">
                <span class="text-xs px-2 py-1 rounded" style="background: var(--surface); color: var(--text-secondary)">1 min prep</span>
                <span class="text-xs px-2 py-1 rounded" style="background: var(--surface); color: var(--text-secondary)">1-2 min talk</span></div></div>`).join('')}</div></div>
      <div class="rounded-2xl p-6 mb-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold" style="color: var(--text)">Part 3: Discussion</h2>
          <span class="px-3 py-1 rounded-full text-xs" style="background: var(--bg); color: var(--text-secondary)">4-5 minutes</span></div>
        <p class="text-sm mb-4" style="color: var(--text-secondary)">Discuss abstract ideas and issues related to the Part 2 topic.</p>
        <div class="space-y-3">
          ${AppData.speakingQuestions.part3.slice(0, 2).map(t => `
            <div class="rounded-xl p-4" style="background: var(--bg); border: 1px solid var(--border)">
              <div class="font-medium mb-2" style="color: var(--primary)">${t.topic}</div>
              <ul class="space-y-1 text-sm" style="color: var(--text-secondary)">${t.questions.slice(0, 2).map(q => `<li>• ${q}</li>`).join('')}</ul></div>`).join('')}</div></div>
      <div class="rounded-2xl p-6" style="background: linear-gradient(135deg, rgba(14,165,233,0.1), rgba(20,184,166,0.1)); border: 1px solid var(--border)">
        <h2 class="text-xl font-bold mb-4" style="color: var(--text)">🎙️ Recording Practice</h2>
        <p class="text-sm mb-4" style="color: var(--text-secondary)">Record yourself answering a cue card question, then review your performance.</p>
        <button onclick="startRecordingSession()" id="record-btn" class="w-full py-4 rounded-xl font-bold text-white text-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2" style="background: linear-gradient(135deg, var(--primary), var(--accent))">
          <span class="text-2xl">🎤</span> Start Recording Session</button>
        <div id="recording-timer" class="hidden text-center mt-4">
          <div class="text-4xl font-mono font-bold timer-display" style="color: var(--error)">00:00</div>
          <p class="text-sm mt-2" style="color: var(--text-secondary)">Recording in progress...</p>
          <button onclick="stopRecording()" class="mt-3 px-6 py-2 rounded-lg font-medium text-white" style="background: var(--error)">Stop Recording</button></div></div></div>`;
}

function startSpeakingPractice(cueCardId) {
  const card = AppData.speakingQuestions.part2.find(c => c.id === cueCardId);
  if (!card) return;
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4';
  modal.style.background = 'rgba(0,0,0,0.7)';
  modal.innerHTML = `<div class="rounded-2xl p-6 max-w-lg w-full" style="background: var(--surface); border: 1px solid var(--border)">
      <h3 class="text-xl font-bold mb-3" style="color: var(--text)">${card.title}</h3>
      <div class="rounded-xl p-4 mb-4 text-sm whitespace-pre-line" style="background: var(--bg); color: var(--text)">${card.cueCard}</div>
      <div class="text-center mb-4">
        <div class="text-5xl font-mono font-bold timer-display mb-2" style="color: var(--primary)" id="prep-timer">01:00</div>
        <p class="text-sm" style="color: var(--text-secondary)">Preparation time</p></div>
      <div class="flex gap-3">
        <button onclick="this.closest('.fixed').remove()" class="flex-1 py-3 rounded-xl font-medium" style="background: var(--bg); color: var(--text); border: 1px solid var(--border)">Close</button>
        <button onclick="startSpeakingTimer(this)" class="flex-1 py-3 rounded-xl font-medium text-white" style="background: var(--primary)">Start Speaking (2 min)</button></div></div>`;
  document.body.appendChild(modal);
}
function startSpeakingTimer(btn) {
  const modal = btn.closest('.fixed');
  let seconds = 120;
  const timerEl = modal.querySelector('#prep-timer');
  timerEl.style.color = 'var(--error)';
  const interval = setInterval(() => {
    seconds--;
    timerEl.textContent = formatTime(seconds);
    if (seconds <= 0) { clearInterval(interval); timerEl.textContent = "Time's up!"; timerEl.style.color = 'var(--success)'; }
  }, 1000);
  btn.remove();
}

let mediaRecorderInstance = null;
let audioChunks = [];
function startRecordingSession() {
  const timerEl = document.getElementById('recording-timer');
  const btn = document.getElementById('record-btn');
  if (!timerEl || !btn) return;
  btn.classList.add('hidden');
  timerEl.classList.remove('hidden');
  let seconds = 0;
  AppState.recordingInterval = setInterval(() => {
    seconds++;
    const display = timerEl.querySelector('.timer-display');
    if (display) display.textContent = formatTime(seconds);
  }, 1000);
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      mediaRecorderInstance = new MediaRecorder(stream);
      audioChunks = [];
      mediaRecorderInstance.ondataavailable = e => audioChunks.push(e.data);
      mediaRecorderInstance.start();
    }).catch(err => { console.log('Mic access denied:', err); });
  }
}
function stopRecording() {
  clearInterval(AppState.recordingInterval);
  if (mediaRecorderInstance && mediaRecorderInstance.state !== 'inactive') {
    mediaRecorderInstance.stop();
    mediaRecorderInstance.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' });
      console.log('Recording saved, size:', blob.size);
    };
  }
  const timerEl = document.getElementById('recording-timer');
  const btn = document.getElementById('record-btn');
  if (timerEl) timerEl.classList.add('hidden');
  if (btn) { btn.classList.remove('hidden'); btn.innerHTML = '<span class="text-2xl">🎤</span> Record Again'; }
  alert('Recording session complete! In a full app, you could playback and review your answer.');
}

// ============================================================================
// PROGRESS & STATISTICS
// ============================================================================
function renderProgress() {
  const quizzes = AppState.userData.quizzesCompleted;
  const totalQuizzes = quizzes.length;
  const avgScore = totalQuizzes > 0 ? Math.round(quizzes.reduce((a, b) => a + b.score, 0) / totalQuizzes) : 0;
  const bestBand = totalQuizzes > 0 ? Math.max(...quizzes.map(q => q.bandScore)) : 0;
  const totalTime = AppState.userData.totalStudyTime;
  const categories = {};
  quizzes.forEach(q => {
    if (!categories[q.category]) categories[q.category] = { total: 0, count: 0 };
    categories[q.category].total += q.score;
    categories[q.category].count += 1;
  });

  return `<div class="page-section max-w-5xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Progress & Statistics</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Track your IELTS preparation journey</p></div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 stagger-children">
        <div class="rounded-2xl p-5 text-center shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-3xl font-bold" style="color: var(--primary)">${totalQuizzes}</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">Quizzes Taken</div></div>
        <div class="rounded-2xl p-5 text-center shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-3xl font-bold" style="color: var(--accent)">${avgScore}%</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">Average Score</div></div>
        <div class="rounded-2xl p-5 text-center shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-3xl font-bold" style="color: var(--success)">${bestBand.toFixed(1)}</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">Best Band</div></div>
        <div class="rounded-2xl p-5 text-center shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="text-3xl font-bold" style="color: var(--text)">${formatDuration(totalTime)}</div>
          <div class="text-xs mt-1" style="color: var(--text-secondary)">Study Time</div></div></div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="rounded-2xl p-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <h3 class="font-bold mb-4" style="color: var(--text)">Score History</h3>
          <div class="chart-container"><canvas id="scoreChart"></canvas></div></div>
        <div class="rounded-2xl p-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <h3 class="font-bold mb-4" style="color: var(--text)">Performance by Category</h3>
          <div class="chart-container"><canvas id="categoryChart"></canvas></div></div></div>
      <h2 class="text-xl font-bold mb-4" style="color: var(--text)">Achievements</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        ${AppData.badges.map(badge => {
          const earned = AppState.userData.badges.includes(badge.id);
          return `<div class="rounded-2xl p-4 text-center transition-all ${earned ? '' : 'opacity-40 grayscale'}" style="background: var(--surface); border: 1px solid var(--border)">
            <div class="text-4xl mb-2">${badge.icon}</div>
            <div class="text-sm font-bold mb-1" style="color: var(--text)">${badge.name}</div>
            <div class="text-xs" style="color: var(--text-secondary)">${badge.description}</div></div>`;
        }).join('')}</div>
      ${quizzes.length > 0 ? `<div class="rounded-2xl p-6 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
        <h3 class="font-bold mb-4" style="color: var(--text)">Quiz History</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead><tr style="border-bottom: 1px solid var(--border)">
              <th class="text-left py-2 px-3" style="color: var(--text-secondary)">Date</th>
              <th class="text-left py-2 px-3" style="color: var(--text-secondary)">Category</th>
              <th class="text-center py-2 px-3" style="color: var(--text-secondary)">Score</th>
              <th class="text-center py-2 px-3" style="color: var(--text-secondary)">Band</th>
              <th class="text-right py-2 px-3" style="color: var(--text-secondary)">Time</th></tr></thead>
            <tbody>${[...quizzes].reverse().map(q => `
              <tr style="border-bottom: 1px solid var(--border)" class="hover:opacity-80">
                <td class="py-2 px-3" style="color: var(--text)">${new Date(q.date).toLocaleDateString()}</td>
                <td class="py-2 px-3" style="color: var(--text)">${q.category}</td>
                <td class="py-2 px-3 text-center font-bold" style="color: ${q.score >= 80 ? 'var(--success)' : q.score >= 60 ? 'var(--warning)' : 'var(--error)'}">${q.score}%</td>
                <td class="py-2 px-3 text-center" style="color: var(--text)">${q.bandScore.toFixed(1)}</td>
                <td class="py-2 px-3 text-right" style="color: var(--text-secondary)">${formatTime(q.timeTaken)}</td></tr>`).join('')}</tbody></table></div></div>` : ''}</div>`;
}

function initProgress() {
  const quizzes = AppState.userData.quizzesCompleted;
  if (quizzes.length === 0) return;
  const scoreCtx = document.getElementById('scoreChart');
  if (scoreCtx && typeof Chart !== 'undefined') {
    new Chart(scoreCtx, {
      type: 'line',
      data: { labels: quizzes.map((_, i) => `Q${i + 1}`), datasets: [{ label: 'Score %', data: quizzes.map(q => q.score), borderColor: '#0ea5e9', backgroundColor: 'rgba(14, 165, 233, 0.1)', tension: 0.4, fill: true, pointRadius: 4, pointBackgroundColor: '#0ea5e9' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
    });
  }
  const catCtx = document.getElementById('categoryChart');
  if (catCtx && typeof Chart !== 'undefined') {
    const categories = {};
    quizzes.forEach(q => { if (!categories[q.category]) categories[q.category] = { total: 0, count: 0 }; categories[q.category].total += q.score; categories[q.category].count += 1; });
    const labels = Object.keys(categories);
    const data = labels.map(l => Math.round(categories[l].total / categories[l].count));
    new Chart(catCtx, {
      type: 'bar',
      data: { labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)), datasets: [{ label: 'Avg Score %', data: data, backgroundColor: ['#0ea5e9', '#14b8a6', '#8b5cf6', '#f59e0b', '#22c55e'], borderRadius: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
    });
  }
}

// ============================================================================
// SETTINGS
// ============================================================================
function renderSettings() {
  return `<div class="page-section max-w-2xl mx-auto px-4 py-6">
      <div class="mb-8"><h1 class="text-3xl font-bold mb-2" style="color: var(--text)">Settings</h1>
      <p class="text-lg" style="color: var(--text-secondary)">Customise your study experience</p></div>
      <div class="space-y-4">
        <div class="rounded-2xl p-5 flex items-center justify-between shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div><h3 class="font-bold" style="color: var(--text)">Dark Mode</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Easier on the eyes during night study</p></div>
          <button onclick="toggleDarkMode()" id="dark-mode-toggle" class="w-14 h-8 rounded-full transition-all relative" style="background: ${AppState.darkMode ? 'var(--primary)' : 'var(--border)'}">
            <div class="w-6 h-6 rounded-full bg-white absolute top-1 transition-all ${AppState.darkMode ? 'left-7' : 'left-1'}" style="box-shadow: 0 2px 4px rgba(0,0,0,0.2)"></div></button></div>
        <div class="rounded-2xl p-5 flex items-center justify-between shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div><h3 class="font-bold" style="color: var(--text)">Export Progress</h3>
          <p class="text-sm" style="color: var(--text-secondary)">Download your data as JSON</p></div>
          <button onclick="Storage.exportAll()" class="px-4 py-2 rounded-xl font-medium text-white" style="background: var(--primary)">Export</button></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="flex items-center justify-between mb-3">
            <div><h3 class="font-bold" style="color: var(--text)">Import Progress</h3>
            <p class="text-sm" style="color: var(--text-secondary)">Restore from a backup file</p></div></div>
          <input type="file" id="import-file" accept=".json" onchange="handleImport(this)" class="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:text-white" style="color: var(--text-secondary)"></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <div class="flex items-center justify-between">
            <div><h3 class="font-bold" style="color: var(--text)">Reset All Progress</h3>
            <p class="text-sm" style="color: var(--text-secondary)">This cannot be undone. Export first!</p></div>
            <button onclick="confirmReset()" class="px-4 py-2 rounded-xl font-medium text-white" style="background: var(--error)">Reset</button></div></div>
        <div class="rounded-2xl p-5 shadow-sm" style="background: var(--surface); border: 1px solid var(--border)">
          <h3 class="font-bold mb-2" style="color: var(--text)">About IELTS Study App</h3>
          <p class="text-sm" style="color: var(--text-secondary)">A complete, offline-capable IELTS preparation tool. All data is stored locally in your browser. Built with HTML, CSS, and JavaScript - no frameworks, no build tools.</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span class="px-2 py-1 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">120 Vocabulary Words</span>
            <span class="px-2 py-1 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">60+ Quiz Questions</span>
            <span class="px-2 py-1 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">3 Reading Passages</span>
            <span class="px-2 py-1 rounded text-xs" style="background: var(--bg); color: var(--text-secondary)">2 Listening Sections</span></div></div></div></div>`;
}
function initSettings() {}
function toggleDarkMode() {
  AppState.darkMode = !AppState.darkMode;
  if (AppState.darkMode) document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
  Storage.save(Storage.KEYS.DARK_MODE, AppState.darkMode);
  navigateTo('settings');
}
function handleImport(input) {
  const file = input.files[0];
  if (!file) return;
  Storage.importAll(file).then(() => { alert('Progress imported successfully! Reloading...'); location.reload(); }).catch(err => { alert('Import failed: ' + err.message); });
}
function confirmReset() {
  if (confirm('⚠️ Are you sure? This will delete ALL your progress, streaks, and vocabulary data. This cannot be undone!')) {
    if (confirm('Really sure? Consider exporting your data first.')) Storage.resetAll();
  }
}

// ============================================================================
// APP INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', initApp);
