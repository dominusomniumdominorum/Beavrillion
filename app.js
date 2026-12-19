// BEAVRILLION // 8-Bit Krillion Engine (Daily Refresh + Lodge Party)

const EPOCH = new Date("2025-01-01T00:00:00").getTime();
let sfxEnabled = true;

// Tiny 8-bit Web Audio SFX synthesizer (no external files needed!)
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playBeep(freq = 440, duration = 0.08, type = "square", gainVal = 0.06) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = gainVal;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function playRarityFanfare(score) {
  if (score >= 900) {
    playBeep(523, 0.08); setTimeout(() => playBeep(659, 0.08), 80);
    setTimeout(() => playBeep(784, 0.08), 160); setTimeout(() => playBeep(1046, 0.22), 240);
  } else if (score >= 650) {
    playBeep(440, 0.08); setTimeout(() => playBeep(587, 0.08), 80); setTimeout(() => playBeep(880, 0.16), 160);
  } else {
    playBeep(330, 0.1); setTimeout(() => playBeep(440, 0.12), 100);
  }
}

document.getElementById("sound-toggle").addEventListener("click", (e) => {
  sfxEnabled = !sfxEnabled;
  e.target.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
  if (sfxEnabled) playBeep(660, 0.07);
});

// Deterministic daily seed so EVERY student gets the same 5 prompts each day
function getTodayKey() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}

function getDailyNumber() {
  const n = new Date();
  const midnight = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
  return Math.max(1, Math.floor((midnight - EPOCH) / 86400000) + 1);
}

function seededRand(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getDailyPrompts(dayNum, count = 5) {
  const pool = [...BEAVRILLION_PROMPTS];
  const out = [];
  let seed = dayNum * 7919;
  while (out.length < count && pool.length > 0) {
    const idx = Math.floor(seededRand(seed++) * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

// Game State
let currentMode = "daily";
let activePrompts = [];
let roundIndex = 0;
let totalScore = 0;
let history = [];
let roomCode = null;

// Elements
const gameScreen = document.getElementById("game-screen");
const resultsScreen = document.getElementById("results-screen");
const lodgeScreen = document.getElementById("lodge-screen");
const archiveScreen = document.getElementById("archive-screen");

const promptBadge = document.getElementById("prompt-badge");
const categoryTag = document.getElementById("category-tag");
const promptText = document.getElementById("prompt-text");
const promptHint = document.getElementById("prompt-hint");
const answerForm = document.getElementById("answer-form");
const answerInput = document.getElementById("answer-input");
const revealPanel = document.getElementById("reveal-panel");
const rarityBadge = document.getElementById("rarity-badge");
const pointsAwarded = document.getElementById("points-awarded");
const revealFlavor = document.getElementById("reveal-flavor");
const meterFill = document.getElementById("meter-fill");
const sampleAnswers = document.getElementById("sample-answers");
const nextRoundBtn = document.getElementById("next-round-btn");
const liveScoreEl = document.getElementById("live-score");
const dailyNumEl = document.getElementById("daily-num");

function showScreen(screen) {
  [gameScreen, resultsScreen, lodgeScreen, archiveScreen].forEach(s => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function setActiveTab(mode) {
  document.querySelectorAll(".mode-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
}

function normalize(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9+$\-\s]/g, "").replace(/\s+/g, " ");
}

function evaluateAnswer(rawInput, promptObj) {
  const clean = normalize(rawInput);
  const dict = promptObj.answers;

  // 1. Exact or substring match in the curated rarity dictionary
  if (dict[clean] !== undefined) {
    return { score: dict[clean], exact: true, matched: clean };
  }
  for (const key of Object.keys(dict)) {
    if (clean.length >= 4 && (key.includes(clean) || clean.includes(key))) {
      return { score: dict[key], exact: true, matched: key };
    }
  }

  // 2. Wildcard niche heuristic: reward specific multi-word / year-tagged deep cuts
  let base = 420;
  if (/\d{2,4}/.test(clean)) base += 180; // year/address/number specificity
  if (clean.split(" ").length >= 2) base += 140; // specific full name/place
  const hash = [...clean].reduce((a, c) => a + c.charCodeAt(0), 0);
  const score = Math.min(910, base + (hash % 180));
  return { score, exact: false, matched: rawInput };
}

function getTier(score) {
  if (score >= 900) return { label: "1-IN-A-KRILLION!", cls: "mythic", emoji: "🟪", msg: "ABSURDLY NICHE! You dug straight into the Beaver archives." };
  if (score >= 650) return { label: "DEEP CUT", cls: "deep", emoji: "🟨", msg: "Certified insider pick. Most folks wouldn't pull that one." };
  if (score >= 350) return { label: "SOLID", cls: "solid", emoji: "🟩", msg: "Clean Beaver knowledge—right in the pocket." };
  return { label: "MAINSTREAM", cls: "common", emoji: "🟦", msg: "Popular pick! Go way more niche next round for big points." };
}

function updateCountdown() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diff = next - now;
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  document.getElementById("countdown").textContent = `${h}:${m}:${s}`;
}

function startDaily() {
  currentMode = "daily";
  setActiveTab("daily");
  const dayNum = getDailyNumber();
  dailyNumEl.textContent = `#${String(dayNum).padStart(3, "0")}`;

  const saved = JSON.parse(localStorage.getItem("beavrillion_8bit_daily") || "null");
  if (saved && saved.key === getTodayKey()) {
    history = saved.history;
    totalScore = saved.totalScore;
    liveScoreEl.textContent = totalScore;
    renderResults(true);
    return;
  }

  activePrompts = getDailyPrompts(dayNum, 5);
  roundIndex = 0;
  totalScore = 0;
  history = [];
  liveScoreEl.textContent = "0";
  showScreen(gameScreen);
  renderRound();
}

function renderRound() {
  const p = activePrompts[roundIndex];
  promptBadge.textContent = currentMode === "lodge" ? `PARTY ${roundIndex + 1}/5` : `ROUND ${roundIndex + 1}/5`;
  categoryTag.textContent = p.category;
  promptText.textContent = p.prompt;
  promptHint.textContent = p.hint;
  answerInput.value = "";
  answerInput.disabled = false;
  document.getElementById("submit-btn").disabled = false;
  revealPanel.classList.add("hidden");
  meterFill.style.width = "0%";
  answerInput.focus();
}

answerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = answerInput.value.trim();
  if (!raw) return;

  answerInput.disabled = true;
  document.getElementById("submit-btn").disabled = true;

  const p = activePrompts[roundIndex];
  const result = evaluateAnswer(raw, p);
  const tier = getTier(result.score);

  totalScore += result.score;
  liveScoreEl.textContent = totalScore;
  history.push({ category: p.category, answer: raw, score: result.score, emoji: tier.emoji, label: tier.label });

  playRarityFanfare(result.score);

  rarityBadge.textContent = tier.label;
  rarityBadge.className = `rarity-pill ${tier.cls}`;
  pointsAwarded.textContent = `+${result.score} PTS`;
  revealFlavor.textContent = result.exact
    ? tier.msg
    : `${tier.msg} (Wildcard archive pull—scored by specificity!)`;

  // Show top 5 rarest sample cuts for fun discovery
  const samples = Object.entries(p.answers)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  sampleAnswers.innerHTML = samples
    .map(([k, v]) => `<span class="chip">${k.toUpperCase()} (${v})</span>`)
    .join("");

  revealPanel.classList.remove("hidden");
  setTimeout(() => {
    meterFill.style.width = `${Math.round((result.score / 1000) * 100)}%`;
  }, 60);

  nextRoundBtn.textContent = roundIndex === activePrompts.length - 1 ? "FINAL SCORE →" : "NEXT ROUND →";
});

nextRoundBtn.addEventListener("click", () => {
  playBeep(520, 0.06);
  roundIndex++;
  if (roundIndex < activePrompts.length) {
    renderRound();
  } else {
    if (currentMode === "daily") {
      localStorage.setItem("beavrillion_8bit_daily", JSON.stringify({
        key: getTodayKey(),
        totalScore,
        history
      }));
    }
    renderResults(false);
  }
});

function getRankTitle(score) {
  if (score >= 4300) return "RANK: 1-IN-A-KRILLION ARCHIVIST";
  if (score >= 3400) return "RANK: HAMMOND ST. LEGEND";
  if (score >= 2500) return "RANK: R+D CENTER INSIDER";
  return "RANK: FRESHMAN BEAVER";
}

function renderResults(alreadyPlayed) {
  showScreen(resultsScreen);
  document.getElementById("final-score").textContent = totalScore;
  document.getElementById("results-rank").textContent = getRankTitle(totalScore);
  document.getElementById("results-title").textContent =
    currentMode === "lodge"
      ? `LODGE PARTY (${roomCode || "SOLO"}) DONE!`
      : alreadyPlayed
        ? "TODAY'S RUN COMPLETE!"
        : "NEW DAILY HIGH!";

  document.getElementById("breakdown-list").innerHTML = history
    .map(h => `
      <div class="breakdown-row">
        <span>${h.emoji} <strong>${h.category}</strong>: ${h.answer}</span>
        <span>+${h.score}</span>
      </div>
    `)
    .join("");
}

document.getElementById("share-btn").addEventListener("click", () => {
  const grid = history.map(h => h.emoji).join("");
  const tag = currentMode === "lodge" ? `BEAVRILLION LODGE (${roomCode})` : `BEAVRILLION #${getDailyNumber()}`;
  const text = `${tag} 🦫\n${grid}\nSCORE: ${totalScore}/5000\n${getRankTitle(totalScore)}\nGO BEAVS!`;
  navigator.clipboard.writeText(text).then(() => {
    playBeep(880, 0.09);
    const toast = document.getElementById("copy-toast");
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 2500);
  });
});

// Tabs
document.querySelectorAll(".mode-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    playBeep(440, 0.05);
    const mode = btn.dataset.mode;
    setActiveTab(mode);
    if (mode === "daily") startDaily();
    else if (mode === "lodge") showScreen(lodgeScreen);
    else showScreen(archiveScreen);
  });
});

document.getElementById("lodge-nav-btn").addEventListener("click", () => {
  playBeep(480, 0.05);
  setActiveTab("lodge");
  showScreen(lodgeScreen);
});

document.getElementById("to-lodge-btn").addEventListener("click", () => {
  setActiveTab("lodge");
  showScreen(lodgeScreen);
});

// Lodge Party (Renamed Puffer Party)
function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let c = "BV";
  for (let i = 0; i < 3; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

function enterRoom(code) {
  const name = document.getElementById("player-handle").value.trim().toUpperCase() || "BEAVER_P1";
  roomCode = code.toUpperCase();
  document.getElementById("room-code-display").textContent = roomCode;
  document.getElementById("lodge-roster").innerHTML = `
    <li>🦫 ${name} [HOST]</li>
    <li>👾 HAMMOND_BOT [READY]</li>
  `;
  document.getElementById("lodge-lobby").classList.add("hidden");
  document.getElementById("lodge-room").classList.remove("hidden");
  playBeep(660, 0.08);
}

document.getElementById("create-lodge-btn").addEventListener("click", () => enterRoom(makeCode()));
document.getElementById("join-lodge-btn").addEventListener("click", () => {
  const val = document.getElementById("join-code-input").value.trim();
  if (!val) return alert("Enter a Lodge code first!");
  enterRoom(val);
});
document.getElementById("copy-code-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(roomCode);
  alert(`COPIED CODE: ${roomCode}`);
});
document.getElementById("leave-lodge-btn").addEventListener("click", () => {
  document.getElementById("lodge-room").classList.add("hidden");
  document.getElementById("lodge-lobby").classList.remove("hidden");
});
document.getElementById("start-lodge-btn").addEventListener("click", () => {
  currentMode = "lodge";
  activePrompts = [...BEAVRILLION_PROMPTS].sort(() => Math.random() - 0.5).slice(0, 5);
  roundIndex = 0;
  totalScore = 0;
  history = [];
  liveScoreEl.textContent = "0";
  showScreen(gameScreen);
  renderRound();
});

// Boot
setInterval(updateCountdown, 1000);
updateCountdown();
startDaily();
