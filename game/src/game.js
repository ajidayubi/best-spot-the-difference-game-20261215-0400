// game.js — Twins of Bramblewick: game state, clicking, timer, hints, scoring.
// The two canvases paint the same scene; the twin gets the difference set.

import { SCENES, SCENE_W, SCENE_H } from "./scenes.js";
import { MORE_SCENES } from "./scenes-more.js";
import {
  playFound, playMiss, playHint, playTick, playWin, playLose, playClick,
  setMuted, isMuted,
} from "./audio.js";

const ALL_SCENES = [...SCENES, ...MORE_SCENES];
const $ = (id) => document.getElementById(id);

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  secondsLeft: 0,
  playing: false,
  paused: false,
  finished: false,
  lastFindAt: 0,
  startedAt: 0,
  glass: { side: "right", x: SCENE_W / 2, y: SCENE_H / 2, visible: false },
};

const best = JSON.parse(localStorage.getItem("bramblewick-best") || "{}");

function scene() { return ALL_SCENES[state.sceneIndex]; }
function remaining() { return scene().diffs.length - state.found.size; }
function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// ------------------------------------------------------------------ painting
function paintPanels() {
  const sc = scene();
  const left = $("canvas-left").getContext("2d");
  const right = $("canvas-right").getContext("2d");
  sc.paint(left, new Set());
  sc.paint(right, new Set(sc.diffs.map((d) => d.id)));
  drawGlass();
}

function drawGlass() {
  if (!state.glass.visible || state.finished) return;
  const canvas = $(state.glass.side === "left" ? "canvas-left" : "canvas-right");
  const ctx = canvas.getContext("2d");
  const { x, y } = state.glass;
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(46,36,64,0.9)";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffdf5e";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 24, y + 24);
  ctx.lineTo(x + 46, y + 46);
  ctx.strokeStyle = "rgba(46,36,64,0.9)";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 8, y); ctx.lineTo(x + 8, y);
  ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8);
  ctx.strokeStyle = "rgba(199,81,124,0.95)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
}

function markerEl(diff, withTick) {
  const el = document.createElement("div");
  el.className = "marker";
  const d = Math.max(44, diff.r * 1.7);
  el.style.left = `${(diff.x / SCENE_W) * 100}%`;
  el.style.top = `${(diff.y / SCENE_H) * 100}%`;
  el.style.width = `${(d / SCENE_W) * 100}%`;
  el.style.aspectRatio = "1";
  if (withTick) {
    const tick = document.createElement("span");
    tick.className = "tick";
    tick.textContent = "✓";
    el.appendChild(tick);
  }
  return el;
}

function renderMarkers() {
  for (const side of ["left", "right"]) {
    const layer = document.querySelector(`[data-markers="${side}"]`);
    layer.innerHTML = "";
    for (const diff of scene().diffs) {
      if (state.found.has(diff.id)) layer.appendChild(markerEl(diff, side === "right"));
    }
  }
}

function renderProgress() {
  const box = $("progress");
  box.innerHTML = "";
  scene().diffs.forEach((diff, i) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.found.has(diff.id) ? " found" : "");
    pip.textContent = state.found.has(diff.id) ? "✓" : String(i + 1);
    box.appendChild(pip);
  });
}

function renderHud() {
  const sc = scene();
  $("hud-scene").textContent = `${sc.name} · ${sc.place}`;
  $("hud-counter").textContent =
    `Found ${state.found.size} of ${sc.diffs.length} · ${remaining()} remain`;
  const timer = $("hud-timer");
  timer.textContent = `⏱ ${fmtTime(state.secondsLeft)}`;
  timer.classList.toggle("low", state.secondsLeft <= 20 && state.playing);
  $("hud-score").textContent = `Score ${state.score}`;
  const streakEl = $("hud-streak");
  streakEl.textContent = `Streak ×${1 + Math.min(state.streak, 7)}`;
  streakEl.classList.toggle("hot", state.streak >= 3);
  $("hint-count").textContent = `(${state.hintsLeft})`;
  $("btn-hint").disabled = state.hintsLeft <= 0 || !state.playing || state.paused;
  document.querySelectorAll("[data-scene-name]").forEach((el) => { el.textContent = sc.name; });
}

function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2100);
}

function say(text) { $("message").textContent = text; }

// ------------------------------------------------------------------ flow
function startScene(index) {
  state.sceneIndex = index;
  state.found = new Set();
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.misses = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.secondsLeft = scene().seconds;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.startedAt = performance.now();
  state.lastFindAt = performance.now();
  state.glass = { side: "right", x: SCENE_W / 2, y: SCENE_H / 2, visible: false };
  $("overlay").hidden = true;
  $("btn-pause").textContent = "⏸ Pause";
  paintPanels();
  renderMarkers();
  renderProgress();
  renderHud();
  renderPicker();
  say(`${scene().blurb} Find all ${scene().diffs.length} differences!`);
}

function starsFor(win) {
  if (!win) return 0;
  let stars = 1;
  if (state.misses <= 3 && state.hintsUsed <= 1) stars++;
  if (state.misses === 0 && state.hintsUsed === 0) stars++;
  return stars;
}

function finish(win) {
  state.playing = false;
  state.finished = true;
  const sc = scene();
  if (win) {
    const timeBonus = Math.ceil(state.secondsLeft) * 10;
    state.score += timeBonus;
    playWin();
    const stars = starsFor(true);
    const prev = best[sc.id] || { stars: 0, score: 0 };
    best[sc.id] = { stars: Math.max(prev.stars, stars), score: Math.max(prev.score, state.score) };
    localStorage.setItem("bramblewick-best", JSON.stringify(best));
    $("overlay-title").textContent = "Picture complete! 🎉";
    $("overlay-body").innerHTML =
      `You found all <strong>${sc.diffs.length} differences</strong> in ${sc.name} ` +
      `with ${fmtTime(state.secondsLeft)} to spare.<br>` +
      `Score <strong>${state.score}</strong> (time bonus +${timeBonus}) · ` +
      `best streak ×${1 + Math.min(state.bestStreak, 7)} · ${state.misses} wrong clicks · ` +
      `${state.hintsUsed} hints`;
    $("overlay-stars").innerHTML =
      "★".repeat(stars) + `<span class="dim">${"★".repeat(3 - stars)}</span>`;
    $("btn-next").textContent =
      state.sceneIndex < ALL_SCENES.length - 1 ? "Next picture →" : "Back to the market ↺";
  } else {
    playLose();
    $("overlay-title").textContent = "Time's up! ⏰";
    $("overlay-body").innerHTML =
      `The twin kept <strong>${remaining()} of ${sc.diffs.length}</strong> secrets in ${sc.name}. ` +
      `The rings show what you found — the rest are still hiding.`;
    $("overlay-stars").innerHTML = `<span class="dim">★★★</span>`;
    $("btn-next").textContent = "Try the next picture →";
  }
  renderHud();
  renderPicker();
  setTimeout(() => { $("overlay").hidden = false; }, win ? 650 : 350);
}

// ------------------------------------------------------------------ guessing
function guess(x, y, side) {
  if (!state.playing || state.paused || state.finished) return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) &&
    Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 30));
  if (hit) {
    state.found.add(hit.id);
    const now = performance.now();
    const quick = now - state.lastFindAt < 9000;
    state.streak = quick ? state.streak + 1 : 0;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.lastFindAt = now;
    const gained = 100 * (1 + Math.min(state.streak, 7));
    state.score += gained;
    playFound(state.streak);
    renderMarkers();
    renderProgress();
    renderHud();
    if (remaining() === 0) {
      say("That's the last one!");
      finish(true);
    } else {
      toast(`✓ ${hit.label}  (+${gained})`);
      say(`${remaining()} difference${remaining() === 1 ? "" : "s"} still hiding…`);
    }
  } else {
    state.misses++;
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    playMiss();
    const layer = document.querySelector(`[data-markers="${side}"]`);
    const xEl = document.createElement("div");
    xEl.className = "miss-x";
    xEl.textContent = "✕";
    xEl.style.left = `${(x / SCENE_W) * 100}%`;
    xEl.style.top = `${(y / SCENE_H) * 100}%`;
    layer.appendChild(xEl);
    setTimeout(() => xEl.remove(), 850);
    toast("✕ Not there — minus 5 seconds");
    renderHud();
    if (state.secondsLeft <= 0) finish(false);
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const hidden = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  const diff = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - 150);
  playHint();
  for (const side of ["left", "right"]) {
    const layer = document.querySelector(`[data-markers="${side}"]`);
    const ring = document.createElement("div");
    ring.className = "hint-ring";
    ring.style.left = `${(diff.x / SCENE_W) * 100}%`;
    ring.style.top = `${(diff.y / SCENE_H) * 100}%`;
    ring.style.width = `${(110 / SCENE_W) * 100}%`;
    ring.style.aspectRatio = "1";
    layer.appendChild(ring);
    setTimeout(() => ring.remove(), 2900);
  }
  toast("💡 Look inside the blue rings… (−150)");
  renderHud();
}

// ------------------------------------------------------------------ picker
function renderPicker() {
  const nav = $("scene-picker");
  nav.innerHTML = "";
  ALL_SCENES.forEach((sc, i) => {
    const btn = document.createElement("button");
    btn.className = "scene-card" + (i === state.sceneIndex ? " active" : "");
    const b = best[sc.id];
    btn.innerHTML =
      `<span class="scene-num">Picture ${i + 1} · ${sc.diffs.length} differences · ${fmtTime(sc.seconds)}</span>` +
      `<span class="scene-title">${sc.name}</span>` +
      `<span class="scene-meta">${sc.place}</span>` +
      (b ? ` <span class="scene-best">${"★".repeat(b.stars)}${"☆".repeat(3 - b.stars)}</span>` : "");
    btn.addEventListener("click", () => { playClick(); startScene(i); });
    nav.appendChild(btn);
  });
}

// ------------------------------------------------------------------ input
function canvasPoint(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * SCENE_W,
    y: ((event.clientY - r.top) / r.height) * SCENE_H,
  };
}

for (const side of ["left", "right"]) {
  const canvas = $(`canvas-${side}`);
  canvas.addEventListener("click", (event) => {
    const p = canvasPoint(canvas, event);
    state.glass = { side, x: p.x, y: p.y, visible: false };
    guess(p.x, p.y, side);
  });
}

$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => { playClick(); startScene(state.sceneIndex); });
$("btn-pause").addEventListener("click", togglePause);
$("btn-sound").addEventListener("click", () => {
  setMuted(!isMuted());
  $("btn-sound").textContent = isMuted() ? "🔇 Muted" : "🔊 Sound";
  if (!isMuted()) playClick();
});
$("btn-help").addEventListener("click", () => { $("help").hidden = false; });
$("btn-help-close").addEventListener("click", () => { $("help").hidden = true; playClick(); });
$("btn-next").addEventListener("click", () => {
  playClick();
  startScene((state.sceneIndex + 1) % ALL_SCENES.length);
});
$("btn-replay").addEventListener("click", () => { playClick(); startScene(state.sceneIndex); });

function togglePause() {
  if (!state.playing || state.finished) return;
  state.paused = !state.paused;
  $("btn-pause").textContent = state.paused ? "▶ Resume" : "⏸ Pause";
  say(state.paused ? "Paused. The twin waits, smugly." : "Back to spotting!");
  renderHud();
}

window.addEventListener("keydown", (event) => {
  const key = event.key;
  if (key >= "1" && key <= "6") { startScene(Number(key) - 1); return; }
  if (key === "h" || key === "H") { useHint(); return; }
  if (key === "p" || key === "P") { togglePause(); return; }
  if (key === "Tab") {
    event.preventDefault();
    state.glass.side = state.glass.side === "left" ? "right" : "left";
    state.glass.visible = true;
    paintPanels();
    return;
  }
  const step = event.shiftKey ? 42 : 16;
  let moved = true;
  if (key === "ArrowLeft") state.glass.x -= step;
  else if (key === "ArrowRight") state.glass.x += step;
  else if (key === "ArrowUp") state.glass.y -= step;
  else if (key === "ArrowDown") state.glass.y += step;
  else moved = false;
  if (moved) {
    event.preventDefault();
    state.glass.x = Math.min(SCENE_W - 8, Math.max(8, state.glass.x));
    state.glass.y = Math.min(SCENE_H - 8, Math.max(8, state.glass.y));
    state.glass.visible = true;
    paintPanels();
    return;
  }
  if (key === "Enter" || key === " ") {
    if (!$("overlay").hidden || !$("help").hidden) return;
    event.preventDefault();
    state.glass.visible = true;
    guess(state.glass.x, state.glass.y, state.glass.side);
    paintPanels();
  }
});

// ------------------------------------------------------------------ clock
let lastTick = performance.now();
let lastWholeSecond = -1;
function loop(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (state.playing && !state.paused && !state.finished) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      renderHud();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      renderHud();
      finish(false);
    }
  }
  requestAnimationFrame(loop);
}

// Demo hook for screenshots / automated playtests: ?demo=found3 etc.
function applyDemo() {
  const demo = new URLSearchParams(location.search).get("demo");
  if (!demo) return;
  if (demo.startsWith("scene")) {
    startScene(Math.min(ALL_SCENES.length - 1, parseInt(demo.slice(5), 10) || 0));
  }
  const sc = scene();
  const m = demo.match(/found(\d+)/);
  if (m) {
    const n = Math.min(Number(m[1]), sc.diffs.length - 2);
    for (let i = 0; i < n; i++) state.found.add(sc.diffs[i].id);
    state.score = n * 240;
    state.streak = 3;
    state.secondsLeft = Math.max(35, sc.seconds - 62);
    renderMarkers(); renderProgress(); renderHud();
    say(`${remaining()} differences still hiding…`);
    toast(`✓ ${sc.diffs[n - 1].label}  (+320)`);
  }
  if (demo.includes("hint")) useHint();
  if (demo.includes("glass")) {
    state.glass = { side: "right", x: 300, y: 200, visible: true };
    paintPanels();
  }
}

startScene(0);
applyDemo();
requestAnimationFrame(loop);
