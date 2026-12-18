// Beavrillion — Daily Refresh + Lodge Party Engine

const EPOCH = new Date("2025-01-01T00:00:00").getTime();

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDailyNumber() {
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.max(1, Math.floor((todayMidnight - EPOCH) / 86400000) + 1);
}

// Deterministic seeded shuffle so EVERY student gets the same 5 daily questions
function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getDailyQuestions(dayNum, count = 5) {
  const pool = [...BCD_QUESTIONS];
  const selected = [];
  let seed = dayNum * 1337;
  while (selected.length < count && pool.length > 0) {
    const idx = Math.floor(seededRandom(seed++) * pool.length);
    selected.push(pool.splice(idx, 1)[0]);
  }
  return selected;
}

// State
let currentMode = "daily";
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let answerResults = []; // true/false for emoji share grid
let isAnswered = false;
let currentRoomCode = null;

// Elements
const dailyNumberEl = document.getElementById("daily-number");
const streakCountEl = document.getElementById("streak-count");
const countdownEl = document.getElementById("countdown");
const categoryBadge = document.getElementById("category-badge");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const nextBtn = document.getElementById("next-btn");

const dailyView = document.getElementById("daily-view");
const resultsView = document.getElementById("results-view");
const lodgeView = document.getElementById("lodge-view");

// Load Stats
function loadStats() {
  const defaults = {
    played: 0,
    totalScore: 0,
    streak: 0,
    bestStreak: 0,
    lastCompletedKey: null,
    todayResults: null
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("beavrillion_stats") || "{}") };
  } catch {
    return defaults;
  }
}

function saveStats(stats) {
  localStorage.setItem("beavrillion_stats", JSON.stringify(stats));
}

function updateStatsUI() {
  const stats = loadStats();
  streakCountEl.textContent = stats.streak;
  document.getElementById("stat-played").textContent = stats.played;
  const avg = stats.played > 0 ? Math.round((stats.totalScore / (stats.played * 5)) * 100) : 0;
  document.getElementById("stat-win-pct").textContent = `${avg}%`;
  document.getElementById("stat-streak").textContent = stats.streak;
  document.getElementById("stat-best").textContent = stats.bestStreak;
}

// Countdown Timer to Midnight
function updateCountdown() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diff = tomorrow - now;
  const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  countdownEl.textContent = `${hrs}:${mins}:${secs}`;
}

// Start Daily Game
function initDaily() {
  const dayNum = getDailyNumber();
  const todayKey = getTodayKey();
  dailyNumberEl.textContent = `#${dayNum}`;
  updateStatsUI();

  const stats = loadStats();
  if (stats.lastCompletedKey === todayKey && stats.todayResults) {
    answerResults = stats.todayResults;
    score = answerResults.filter(Boolean).length;
    showResults(true);
    return;
  }

  currentMode = "daily";
  activeQuestions = getDailyQuestions(dayNum, 5);
  currentIndex = 0;
  score = 0;
  answerResults = [];
  dailyView.classList.remove("hidden");
  resultsView.classList.add("hidden");
  lodgeView.classList.add("hidden");
  renderQuestion();
}

function renderQuestion() {
  isAnswered = false;
  feedbackBox.classList.add("hidden");
  nextBtn.classList.add("hidden");

  const q = activeQuestions[currentIndex];
  categoryBadge.textContent = currentMode === "lodge" ? `LODGE PARTY • ${q.category}` : q.category;
  progressText.textContent = `Question ${currentIndex + 1} of ${activeQuestions.length}`;
  questionText.textContent = q.question;

  optionsContainer.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, clickedBtn) {
  if (isAnswered) return;
  isAnswered = true;

  const q = activeQuestions[currentIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach(b => (b.disabled = true));

  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) {
    clickedBtn.classList.add("correct");
    score++;
    feedbackBox.className = "feedback correct";
    feedbackBox.innerHTML = `<strong>Correct!</strong> ${q.fact}`;
  } else {
    clickedBtn.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    feedbackBox.className = "feedback wrong";
    feedbackBox.innerHTML = `<strong>Not quite!</strong> ${q.fact}`;
  }

  answerResults.push(isCorrect);
  feedbackBox.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "See Results →" : "Next Question →";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < activeQuestions.length) {
    renderQuestion();
  } else {
    if (currentMode === "daily") {
      const stats = loadStats();
      const todayKey = getTodayKey();
      if (stats.lastCompletedKey !== todayKey) {
        stats.played++;
        stats.totalScore += score;
        stats.streak = score >= 3 ? stats.streak + 1 : 0;
        stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
        stats.lastCompletedKey = todayKey;
        stats.todayResults = answerResults;
        saveStats(stats);
        updateStatsUI();
      }
    }
    showResults(false);
  }
});

function showResults(alreadyPlayed) {
  dailyView.classList.add("hidden");
  resultsView.classList.remove("hidden");
  lodgeView.classList.add("hidden");

  document.getElementById("final-score").textContent = score;
  const emojis = answerResults.map(r => (r ? "🟦" : "⬜")).join("");
  document.getElementById("emoji-grid").textContent = emojis;

  const sub = document.getElementById("results-subtitle");
  if (currentMode === "lodge") {
    sub.textContent = `Lodge Party (${currentRoomCode || "SOLO"}) finished! Challenge your friends to beat your score.`;
  } else if (alreadyPlayed) {
    sub.textContent = "You already completed today's Beavrillion! Come back at midnight for a fresh set.";
  } else {
    sub.textContent = score === 5 ? "Perfect 5/5! True BCD Legend." : "Nice run! Share your score with the squad.";
  }
}

// Share Card
document.getElementById("share-btn").addEventListener("click", () => {
  const dayNum = getDailyNumber();
  const emojis = answerResults.map(r => (r ? "🟦" : "⬜")).join("");
  const label = currentMode === "lodge" ? `Beavrillion Lodge Party (${currentRoomCode})` : `Beavrillion #${dayNum}`;
  const text = `${label} 🦫\nScore: ${score}/5\n${emojis}\nGo Beavs!`;
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById("share-toast");
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 2500);
  });
});

// Tabs & Navigation
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    if (tab.dataset.mode === "daily") {
      initDaily();
    } else {
      openLodgeView();
    }
  });
});

function openLodgeView() {
  dailyView.classList.add("hidden");
  resultsView.classList.add("hidden");
  lodgeView.classList.remove("hidden");
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("active", t.dataset.mode === "lodge");
  });
}

document.getElementById("party-btn").addEventListener("click", openLodgeView);
document.getElementById("start-lodge-from-results").addEventListener("click", openLodgeView);

// Lodge Party Logic (Renamed Puffer Party)
const lodgeLobby = document.getElementById("lodge-lobby");
const lodgeActive = document.getElementById("lodge-active");
const playerList = document.getElementById("player-list");

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "BC";
  for (let i = 0; i < 3; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function enterLodge(code) {
  const name = document.getElementById("player-name").value.trim() || "Beaver Player";
  currentRoomCode = code.toUpperCase();
  document.getElementById("active-room-code").textContent = currentRoomCode;
  playerList.innerHTML = `<li>🦫 ${name} (Host)</li><li>🤖 Hammond Bot (Ready)</li>`;
  lodgeLobby.classList.add("hidden");
  lodgeActive.classList.remove("hidden");
}

document.getElementById("create-room-btn").addEventListener("click", () => {
  enterLodge(generateRoomCode());
});

document.getElementById("join-room-btn").addEventListener("click", () => {
  const input = document.getElementById("room-code-input").value.trim();
  if (!input) {
    alert("Enter a Lodge code first!");
    return;
  }
  enterLodge(input);
});

document.getElementById("copy-room-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(currentRoomCode);
  alert(`Copied Lodge Code: ${currentRoomCode}`);
});

document.getElementById("leave-room-btn").addEventListener("click", () => {
  currentRoomCode = null;
  lodgeActive.classList.add("hidden");
  lodgeLobby.classList.remove("hidden");
});

document.getElementById("start-party-game-btn").addEventListener("click", () => {
  currentMode = "lodge";
  // Randomize fresh 5-round set for the party
  const pool = [...BCD_QUESTIONS].sort(() => Math.random() - 0.5);
  activeQuestions = pool.slice(0, 5);
  currentIndex = 0;
  score = 0;
  answerResults = [];
  lodgeView.classList.add("hidden");
  dailyView.classList.remove("hidden");
  renderQuestion();
});

// Modals
document.getElementById("stats-btn").addEventListener("click", () => {
  updateStatsUI();
  document.getElementById("stats-modal").classList.remove("hidden");
});

document.getElementById("help-btn").addEventListener("click", () => {
  document.getElementById("help-modal").classList.remove("hidden");
});

document.querySelectorAll(".close-modal").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});

// Boot
setInterval(updateCountdown, 1000);
updateCountdown();
initDaily();
