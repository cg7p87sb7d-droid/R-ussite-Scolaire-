/* ============================================
   RÉUSSITE SCOLAIRE — Logique applicative
   Quiz lecture / vocabulaire / grammaire,
   TTS américain, licence, progression.
   ============================================ */

"use strict";

/* ————— État & progression ————— */
const STORAGE_KEY = "reussite-scolaire-v1";
let state = {
  sectionsDone: {},
  answersCount: 0,
  bestScore: 0,
  streak: 0,
  lastActive: null,
  voiceURI: null,
  speechRate: 0.9
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch (e) { /* ignore */ }
  updateStreak();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActive === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak = state.lastActive === yesterday ? state.streak + 1 : 1;
  state.lastActive = today;
  saveState();
}

function touchActivity() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActive !== today) updateStreak();
}

/* ————— Synthèse vocale ————— */
let usVoices = [];
let preferredVoiceURI = null;
let speechRate = 0.9;

const VOICE_PRIORITY = [
  /samantha/i, /alex/i, /ava/i, /allison/i, /susan/i,
  /google us english/i, /google.*us/i,
  /karen/i, /moira/i, /tessa/i, /fiona/i,
  /daniel/i, /arthur/i, /oliver/i,
  /zira/i, /david/i, /mark/i, /guy/i
];

function scoreVoice(v) {
  let score = 0;
  if (v.lang === "en-US") score += 100;
  else if (v.lang && v.lang.startsWith("en")) score += 20;
  VOICE_PRIORITY.forEach((re, i) => {
    if (re.test(v.name)) score += (100 - i * 5);
  });
  if (/enhanced|premium|neural/i.test(v.name)) score += 50;
  if (/google/i.test(v.name)) score += 30;
  return score;
}

function loadVoicesUS() {
  if (!("speechSynthesis" in window)) return;
  usVoices = speechSynthesis.getVoices()
    .filter(v => v.lang === "en-US" || (v.lang && v.lang.startsWith("en")))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
  populateVoiceSelect();
}

if ("speechSynthesis" in window) {
  loadVoicesUS();
  speechSynthesis.onvoiceschanged = loadVoicesUS;
}

function getActiveVoice() {
  if (preferredVoiceURI) {
    const v = usVoices.find(x => x.voiceURI === preferredVoiceURI);
    if (v) return v;
  }
  const us = usVoices.filter(v => v.lang === "en-US");
  return us[0] || usVoices[0] || null;
}

function speakTTS(text, onEnd) {
  if (!("speechSynthesis" in window)) { if (onEnd) onEnd(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = speechRate;
  const v = getActiveVoice();
  if (v) { u.voice = v; u.lang = v.lang; }
  u.onend = () => { if (onEnd) onEnd(); };
  u.onerror = () => { if (onEnd) onEnd(); };
  speechSynthesis.speak(u);
}

/* Joue le MP3 pré-enregistré si disponible, sinon la voix du téléphone */
function speak(text, onEnd, audioPath) {
  if (audioPath) {
    const audio = new Audio("audio/" + audioPath);
    let settled = false;
    const fallback = () => { if (!settled) { settled = true; speakTTS(text, onEnd); } };
    audio.onended = () => { if (!settled) { settled = true; if (onEnd) onEnd(); } };
    audio.onerror = fallback;
    stopSpeaking();
    audio.play().catch(fallback);
    return;
  }
  speakTTS(text, onEnd);
}

function stopSpeaking() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

/* ————— Navigation ————— */
const views = {
  home: document.getElementById("view-home"),
  passages: document.getElementById("view-passages"),
  quiz: document.getElementById("view-quiz"),
  profile: document.getElementById("view-profile")
};

function showView(name) {
  Object.values(views).forEach(v => v.classList.remove("active"));
  if (views[name]) views[name].classList.add("active");
  document.querySelectorAll(".nav-btn[data-view]").forEach(b => {
    b.classList.toggle("active", b.dataset.view === name);
  });
  updatePremiumBadge();
  stopSpeaking();
  hideTTSBar();
  window.scrollTo(0, 0);
  if (name === "profile") renderProfile();
  if (name === "home") renderHome();
}

document.querySelectorAll(".nav-btn[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.id === "nav-random-quiz") startRandomQuiz();
    else showView(btn.dataset.view);
  });
});

function updatePremiumBadge() {
  const badge = document.getElementById("premium-badge");
  if (badge) badge.style.display = License.isPremium() ? "flex" : "none";
}

/* ————— Décor SVG ————— */
function renderBgDecor() {
  const stars = [];
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 100, y = Math.random() * 70;
    const dur = (2 + Math.random() * 4).toFixed(1);
    const del = (Math.random() * 5).toFixed(1);
    stars.push(`<circle cx="${x}%" cy="${y}%" r="1.5" fill="#8fa3d4" opacity="0.4">
      <animate attributeName="opacity" values="0.1;0.8;0.1" dur="${dur}s" begin="${del}s" repeatCount="indefinite"/>
    </circle>`);
  }
  document.getElementById("bg-decor").innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${stars.join("")}</svg>`;
}

/* ————— Accueil ————— */
function renderHome() {
  document.getElementById("stat-sections").textContent = Object.keys(state.sectionsDone).length;
  document.getElementById("stat-answers").textContent = state.answersCount;
  document.getElementById("stat-score").textContent = state.bestScore + "%";
  document.getElementById("streak-count").textContent = state.streak;

  const grid = document.getElementById("section-grid");
  grid.innerHTML = "";
  const premium = License.isPremium();
  SECTIONS.forEach(sec => {
    const locked = sec.premium && !premium;
    const done = state.sectionsDone[sec.id];
    const count = sec.questions ? sec.questions.length : sec.passages.length + " textes";
    const card = document.createElement("button");
    card.className = "category-card" + (locked ? " locked" : "");
    card.innerHTML = `
      <div class="cat-icon" style="background:${sec.couleur}22">${locked ? "🔒" : sec.icon}</div>
      <div class="cat-info">
        <div class="cat-title">${sec.titre}</div>
        <div class="cat-sub">${locked ? "Premium — débloquez avec une clé" : sec.sousTitre}</div>
      </div>
      <span class="cat-count">${locked ? "👑" : count}</span>
      ${done ? '<span class="cat-done">✓</span>' : ""}
    `;
    card.addEventListener("click", () => {
      if (locked) { showView("profile"); return; }
      openSection(sec.id);
    });
    grid.appendChild(card);
  });
}

document.getElementById("btn-start").addEventListener("click", () => {
  const next = SECTIONS.find(s => !state.sectionsDone[s.id] && (!s.premium || License.isPremium()));
  openSection((next || SECTIONS[0]).id);
});

/* ————— Ouverture d'une section ————— */
function openSection(sectionId) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  if (!sec) return;
  if (sec.premium && !License.isPremium()) { showView("profile"); return; }
  touchActivity();

  if (sec.id === "reading") {
    renderPassageList(sec);
    showView("passages");
  } else {
    startQuiz(sec.questions.map((q, i) => ({
      ...q, section: sec.titre,
      audio: sec.id + "_" + i + ".mp3",
      audioAnswer: sec.id + "_" + i + "_a.mp3"
    })), sec.titre, null);
  }
}

function renderPassageList(sec) {
  const list = document.getElementById("passage-list");
  list.innerHTML = "";
  sec.passages.forEach((p, i) => {
    const card = document.createElement("button");
    card.className = "passage-card";
    card.innerHTML = `
      <h3>Texte ${i + 1}</h3>
      <p>${p.texte}</p>
      <div class="passage-meta">${p.questions.length} questions →</div>
    `;
    card.addEventListener("click", () => {
      startQuiz(p.questions.map((q, qi) => ({
        ...q, section: "Lecture",
        audio: "reading_" + i + "_" + qi + ".mp3",
        audioAnswer: "reading_" + i + "_" + qi + "_a.mp3"
      })), "Lecture — Texte " + (i + 1), p.texte, i);
    });
    list.appendChild(card);
  });
}

document.getElementById("btn-back-passages").addEventListener("click", () => showView("home"));
document.getElementById("btn-back-quiz").addEventListener("click", () => showView("home"));

/* ————— Quiz ————— */
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizSectionId = null;
let currentPassageText = null;
let currentPassageIndex = null;

/* Découpage identique à la génération des audios (segments < 180 car) */
function splitTextSegments(text, maxLen) {
  if (text.length <= maxLen) return [text];
  const segments = [];
  let remaining = text;
  while (remaining.length > maxLen) {
    let cut = remaining.lastIndexOf(". ", maxLen);
    if (cut < maxLen * 0.5) cut = remaining.lastIndexOf(" ", maxLen);
    if (cut < 1) cut = maxLen;
    segments.push(remaining.slice(0, cut + 1).trim());
    remaining = remaining.slice(cut + 1).trim();
  }
  if (remaining) segments.push(remaining);
  return segments;
}

/* Écoute séquentielle des segments MP3 du texte de lecture */
function listenPassage(pi, text) {
  const segments = splitTextSegments(text, 180);
  let s = 0;
  const nextSegment = () => {
    if (s >= segments.length) return;
    const seg = segments[s];
    const path = "passages_" + pi + "_" + s + ".mp3";
    s++;
    speak(seg, nextSegment, path);
  };
  nextSegment();
}

function startQuiz(questions, title, passageText, passageIndex) {
  quizQuestions = questions;
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  currentPassageText = passageText;
  currentPassageIndex = (passageIndex !== undefined) ? passageIndex : null;
  quizSectionId = SECTIONS.find(s => s.titre === title.split(" —")[0])?.id || null;

  document.getElementById("quiz-title").textContent = title;
  document.getElementById("quiz-result").style.display = "none";
  document.getElementById("quiz-body").style.display = "block";
  const pt = document.getElementById("passage-text");
  if (passageText) {
    pt.style.display = "block";
    pt.innerHTML = `<span class="passage-label">📖 Texte de lecture</span>${passageText}
      <button class="btn btn-primary" id="btn-listen-passage" style="margin-top:14px;width:auto;padding:10px 20px">🔊 ÉCOUTER LE TEXTE</button>`;
    document.getElementById("btn-listen-passage").addEventListener("click", () => {
      listenPassage(currentPassageIndex, passageText);
    });
  } else {
    pt.style.display = "none";
  }
  renderQuizQuestion();
  showView("quiz");
}

function startRandomQuiz() {
  const premium = License.isPremium();
  const all = [];
  SECTIONS.forEach(sec => {
    if (sec.premium && !premium) return;
    if (sec.questions) sec.questions.forEach((q, i) => all.push({
      ...q, section: sec.titre,
      audio: sec.id + "_" + i + ".mp3",
      audioAnswer: sec.id + "_" + i + "_a.mp3"
    }));
    if (sec.passages) sec.passages.forEach((p, pi) => p.questions.forEach((q, qi) => all.push({
      ...q, section: "Lecture",
      audio: "reading_" + pi + "_" + qi + ".mp3",
      audioAnswer: "reading_" + pi + "_" + qi + "_a.mp3"
    })));
  });
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  startQuiz(all.slice(0, 10), "Quiz mixte", null);
}

function renderQuizQuestion() {
  if (quizIndex >= quizQuestions.length) { showQuizResult(); return; }
  quizAnswered = false;
  const q = quizQuestions[quizIndex];

  document.getElementById("quiz-counter").textContent =
    `Question ${quizIndex + 1} / ${quizQuestions.length}`;
  document.getElementById("quiz-score").textContent = quizScore;
  document.getElementById("quiz-progress").style.width =
    (100 * quizIndex / quizQuestions.length) + "%";

  const body = document.getElementById("quiz-body");
  body.innerHTML = `
    <div class="quiz-question">
      <div class="quiz-q-label">${q.section || "Question"}</div>
      <div class="quiz-q-text" style="font-size:1.1rem">${q.q}</div>
      <button class="speak-btn" id="quiz-speak" style="margin:14px auto 0" title="Écouter la question">🔊</button>
    </div>
    <div class="quiz-options"></div>
    <div id="quiz-feedback"></div>
  `;
  document.getElementById("quiz-speak").addEventListener("click", () =>
    speak(q.q, null, q.audio ? q.audio : null));

  const optionsDiv = body.querySelector(".quiz-options");
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => answerQuiz(i === q.answer, btn, q));
    optionsDiv.appendChild(btn);
  });
}

function answerQuiz(correct, btn, q) {
  if (quizAnswered) return;
  quizAnswered = true;
  if (correct) quizScore++;
  state.answersCount++;
  saveState();
  document.getElementById("quiz-score").textContent = quizScore;

  const options = document.querySelectorAll(".quiz-option");
  options.forEach((o, i) => {
    o.disabled = true;
    if (i === q.answer) o.classList.add("correct");
  });
  if (!correct) btn.classList.add("wrong");
  speak(q.options[q.answer], null, q.audioAnswer ? q.audioAnswer : null);

  const fb = document.getElementById("quiz-feedback");
  fb.innerHTML = `
    <div class="quiz-feedback ${correct ? "good" : "bad"}">
      ${correct ? "✓ Bravo !" : "✗ Réponse : " + q.options[q.answer]}
    </div>
    <div class="phrase-note" style="margin-top:10px">${q.explanation}</div>
    <button class="btn btn-primary quiz-next" id="quiz-next-btn">
      ${quizIndex + 1 < quizQuestions.length ? "Question suivante →" : "Voir mon résultat 🏁"}
    </button>
  `;
  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    quizIndex++;
    renderQuizQuestion();
  });
}

function showQuizResult() {
  document.getElementById("quiz-body").style.display = "none";
  const pct = Math.round(100 * quizScore / quizQuestions.length);
  if (pct > state.bestScore) { state.bestScore = pct; }
  if (quizSectionId) state.sectionsDone[quizSectionId] = true;
  saveState();
  touchActivity();

  const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪";
  const msg = pct >= 80 ? "Excellent ! Vous êtes prêt !"
    : pct >= 50 ? "Bien joué ! Continuez ainsi !"
    : "Bon début ! Réessayez pour progresser !";

  const res = document.getElementById("quiz-result");
  res.style.display = "block";
  res.innerHTML = `
    <div class="quiz-result-emoji">${emoji}</div>
    <h3>Session terminée !</h3>
    <div class="quiz-result-score">${quizScore} / ${quizQuestions.length}</div>
    <p>${msg}</p>
    <button class="btn btn-primary btn-lg" id="quiz-again">↻ Refaire une session</button>
    <button class="btn btn-icon" id="quiz-home" style="margin:12px auto 0">← Accueil</button>
  `;
  document.getElementById("quiz-again").addEventListener("click", () => {
    if (currentPassageText) {
      const sec = SECTIONS.find(s => s.id === "reading");
      const idx = currentPassageIndex;
      const p = sec.passages[idx];
      startQuiz(p.questions.map((q, qi) => ({
        ...q, section: "Lecture",
        audio: "reading_" + idx + "_" + qi + ".mp3",
        audioAnswer: "reading_" + idx + "_" + qi + "_a.mp3"
      })), "Lecture — Texte " + (idx + 1), p.texte, idx);
    } else if (quizSectionId) {
      openSection(quizSectionId);
    } else {
      startRandomQuiz();
    }
  });
  document.getElementById("quiz-home").addEventListener("click", () => showView("home"));
}

/* ————— Profil ————— */
function renderProfile() {
  document.getElementById("p-sections").textContent = Object.keys(state.sectionsDone).length;
  document.getElementById("p-answers").textContent = state.answersCount;
  document.getElementById("p-streak").textContent = state.streak;
  document.getElementById("p-score").textContent = state.bestScore + "%";

  const premium = License.isPremium();
  const status = document.getElementById("license-status");
  const activate = document.getElementById("license-activate");
  if (premium) {
    status.innerHTML = '<div class="license-badge">👑 Premium actif — merci !</div>';
    activate.style.display = "none";
    document.getElementById("btn-deactivate-license").style.display = "block";
  } else {
    status.innerHTML = '<div class="license-badge free">Version gratuite — Vocabulaire inclus</div>';
    activate.style.display = "block";
    document.getElementById("btn-deactivate-license").style.display = "none";
  }
  renderVoiceSettings();
}

document.getElementById("license-btn").addEventListener("click", async () => {
  const input = document.getElementById("license-input");
  const msg = document.getElementById("license-msg");
  const key = input.value.trim();
  if (!key) { msg.textContent = "Entrez votre clé."; msg.className = "license-msg err"; return; }
  msg.textContent = "Vérification…";
  msg.className = "license-msg";
  const ok = await License.activate(key);
  if (ok) {
    msg.textContent = "🎉 Licence activée ! Toutes les sections sont débloquées.";
    msg.className = "license-msg ok";
    input.value = "";
    updatePremiumBadge();
    renderProfile();
    renderHome();
  } else {
    msg.textContent = "Clé invalide. Vérifiez et réessayez.";
    msg.className = "license-msg err";
  }
});

document.getElementById("btn-deactivate-license").addEventListener("click", () => {
  if (!confirm("Désactiver le Premium sur cet appareil ?")) return;
  License.deactivate();
  updatePremiumBadge();
  renderProfile();
  renderHome();
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Effacer toute votre progression ?")) {
    state = { sectionsDone: {}, answersCount: 0, bestScore: 0, streak: 0, lastActive: null, voiceURI: null, speechRate: 0.9 };
    saveState();
    renderProfile();
    renderHome();
  }
});

/* ————— Réglages de voix ————— */
function populateVoiceSelect() {
  const select = document.getElementById("voice-select");
  if (!select) return;
  select.innerHTML = "";
  if (!usVoices.length) {
    select.innerHTML = '<option>Aucune voix disponible</option>';
    document.getElementById("voice-info").textContent =
      "Aucune voix English trouvée. Sur iPhone : Réglages → Accessibilité → Contenu énoncé → Voix.";
    return;
  }
  usVoices.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.voiceURI;
    opt.textContent = v.name + (v.lang === "en-US" ? " 🇺🇸" : " (" + v.lang + ")");
    if (v.voiceURI === getActiveVoice()?.voiceURI) opt.selected = true;
    select.appendChild(opt);
  });
  const active = getActiveVoice();
  document.getElementById("voice-info").textContent = active
    ? "Voix active : " + active.name : "";
}

function renderVoiceSettings() {
  preferredVoiceURI = state.voiceURI;
  speechRate = state.speechRate || 0.9;
  populateVoiceSelect();
  document.querySelectorAll(".speed-btn").forEach(b => {
    b.classList.toggle("active", parseFloat(b.dataset.speed) === speechRate);
  });
}

document.getElementById("voice-select").addEventListener("change", (e) => {
  state.voiceURI = e.target.value;
  preferredVoiceURI = state.voiceURI;
  saveState();
  speak("Hello! This is how I sound. Are you ready for your test?");
});

document.querySelectorAll(".speed-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    speechRate = parseFloat(btn.dataset.speed);
    state.speechRate = speechRate;
    saveState();
    document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    speak("Hello! This is how I sound at this speed.");
  });
});

/* ————— Barre TTS ————— */
function showTTSBar(text) {
  const bar = document.getElementById("tts-bar");
  bar.style.display = "flex";
  document.getElementById("tts-text").textContent = text;
  document.getElementById("tts-status").textContent = "🔊 Prononciation US";
}

function hideTTSBar() {
  document.getElementById("tts-bar").style.display = "none";
}

document.getElementById("tts-play").addEventListener("click", () => {
  const text = document.getElementById("tts-text").textContent;
  if (text) speak(text);
});

document.getElementById("tts-close").addEventListener("click", () => {
  stopSpeaking();
  hideTTSBar();
});

document.getElementById("btn-speak-word").addEventListener("click", () => {
  const premium = License.isPremium();
  const words = ["What's up?", "To achieve", "Reliable", "Urgent", "To borrow", "Ancient", "Challenge", "Opportunity"];
  const w = words[Math.floor(Math.random() * words.length)];
  showTTSBar(w);
  speak(w);
});

/* ————— Init ————— */
loadState();
renderBgDecor();
renderHome();
updatePremiumBadge();
