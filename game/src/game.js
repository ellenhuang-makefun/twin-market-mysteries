// Twin Market Mysteries — game state, rendering loop and HUD.
// Two canvases show the same scene; variant 1 carries the ten changes.
// Clicking either panel (or marking with the keyboard ring) checks the
// point against the level's difference list in levels.js.

"use strict";

var Game = (function () {
  var PANEL_W = 600, PANEL_H = 470;
  var leftCanvas, rightCanvas, leftCtx, rightCtx;
  var els = {};
  var state = null;
  var starsEarned = [0, 0, 0];
  var startTime = 0;

  function freshState(levelIndex) {
    return {
      levelIndex: levelIndex,
      found: {},            // difference id -> time found (for the pop effect)
      mistakes: 0,
      score: 0,
      hintsLeft: 3,
      hintId: null,
      hintUntil: 0,
      misses: [],           // {panel, x, y, at}
      cursor: { panel: 0, x: 300, y: 235, visible: false },
      finished: false,
      elapsed: 0,
      message: ""
    };
  }

  function level() { return LEVELS[state.levelIndex]; }
  function foundCount() { return Object.keys(state.found).length; }

  function init() {
    leftCanvas = document.getElementById("panel-left");
    rightCanvas = document.getElementById("panel-right");
    leftCtx = leftCanvas.getContext("2d");
    rightCtx = rightCanvas.getContext("2d");
    ["counter", "progress-dots", "scene-name", "scene-sub", "timer", "par",
     "score", "mistakes", "hint-btn", "restart-btn", "sound-btn", "message",
     "level-tabs", "overlay", "overlay-stars", "overlay-title",
     "overlay-text", "overlay-stats", "overlay-next", "overlay-replay"
    ].forEach(function (id) { els[id] = document.getElementById(id); });

    buildLevelTabs();
    buildProgressDots();
    bindInput();
    startLevel(0);
    requestAnimationFrame(frame);
  }

  function buildLevelTabs() {
    els["level-tabs"].innerHTML = "";
    LEVELS.forEach(function (lv, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-tab";
      btn.innerHTML = "<b>" + (i + 1) + ". " + lv.name + "</b><span>" +
        starText(starsEarned[i]) + "</span>";
      btn.addEventListener("click", function () {
        SoundBox.click();
        startLevel(i);
      });
      els["level-tabs"].appendChild(btn);
    });
  }

  function starText(n) {
    return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n);
  }

  function buildProgressDots() {
    els["progress-dots"].innerHTML = "";
    for (var i = 0; i < 10; i++) {
      els["progress-dots"].appendChild(document.createElement("i"));
    }
  }

  function startLevel(index) {
    state = freshState(index);
    startTime = performance.now();
    els.overlay.hidden = true;
    setMessage("Find all 10 differences in the " + level().name + ".");
    refreshTabs();
    refreshHud();
  }

  function refreshTabs() {
    var tabs = els["level-tabs"].children;
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].className = "level-tab" + (i === state.levelIndex ? " active" : "");
      tabs[i].querySelector("span").textContent = starText(starsEarned[i]);
    }
  }

  function setMessage(text) {
    state.message = text;
    els.message.textContent = text;
  }

  function formatTime(seconds) {
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function refreshHud() {
    var found = foundCount();
    var remain = 10 - found;
    els.counter.textContent = "Found " + found + "/10 · " + remain +
      (remain === 1 ? " remains" : " remain");
    var dots = els["progress-dots"].children;
    for (var i = 0; i < dots.length; i++) {
      dots[i].className = i < found ? "found" : "";
    }
    els["scene-name"].textContent = level().name;
    els["scene-sub"].textContent = "Level " + (state.levelIndex + 1) +
      " of 3 · " + level().sub;
    els.par.textContent = "Par " + formatTime(level().parSeconds);
    els.score.textContent = state.score;
    els.mistakes.textContent = "Mistakes " + state.mistakes;
    els["hint-btn"].textContent = "Hint (H) · " + state.hintsLeft + " left";
    els["hint-btn"].disabled = state.hintsLeft <= 0 || state.finished;
  }

  // ---------- rendering ----------
  function frame(now) {
    if (!state.finished) {
      state.elapsed = (now - startTime) / 1000;
    }
    els.timer.textContent = formatTime(state.elapsed);
    var t = now / 1000;
    drawPanel(leftCtx, 0, t, now);
    drawPanel(rightCtx, 1, t, now);
    requestAnimationFrame(frame);
  }

  function drawPanel(ctx, variant, t, now) {
    var lv = level();
    var ids = lv.differences.map(function (d) { return d.id; });
    ctx.clearRect(0, 0, PANEL_W, PANEL_H);
    lv.draw(ctx, variant, t, ids);
    drawHintPulse(ctx, now);
    drawFoundMarkers(ctx, now);
    drawMisses(ctx, variant, now);
    if (state.cursor.visible && state.cursor.panel === variant) {
      drawCursor(ctx, state.cursor.x, state.cursor.y, t);
    }
  }

  function drawFoundMarkers(ctx, now) {
    level().differences.forEach(function (d) {
      var at = state.found[d.id];
      if (!at) return;
      var age = (now - at) / 1000;
      var pop = age < 0.45 ? 1 + 0.55 * Math.sin(age / 0.45 * Math.PI) : 1;
      var r = Math.min(d.r, 40) * pop;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Art.TAU);
      ctx.strokeStyle = "#ffd24d";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(d.x, d.y, r + 4, 0, Art.TAU);
      ctx.strokeStyle = "rgba(160, 58, 36, 0.9)";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      // Little check badge at the top of the ring.
      Art.circle(ctx, d.x + r * 0.72, d.y - r * 0.72, 11, "#2e9e5b");
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(d.x + r * 0.72 - 5, d.y - r * 0.72);
      ctx.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4);
      ctx.lineTo(d.x + r * 0.72 + 5.5, d.y - r * 0.72 - 4.5);
      ctx.stroke();
    });
  }

  function drawMisses(ctx, variant, now) {
    state.misses = state.misses.filter(function (m) { return now - m.at < 900; });
    state.misses.forEach(function (m) {
      if (m.panel !== variant) return;
      var alpha = 1 - (now - m.at) / 900;
      ctx.strokeStyle = "rgba(230, 60, 60," + alpha.toFixed(2) + ")";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x - 13, m.y - 13);
      ctx.lineTo(m.x + 13, m.y + 13);
      ctx.moveTo(m.x + 13, m.y - 13);
      ctx.lineTo(m.x - 13, m.y + 13);
      ctx.stroke();
    });
  }

  function drawHintPulse(ctx, now) {
    if (!state.hintId || now > state.hintUntil) return;
    var d = null;
    level().differences.forEach(function (item) {
      if (item.id === state.hintId) d = item;
    });
    if (!d) return;
    var phase = (now % 700) / 700;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 52 + phase * 34, 0, Art.TAU);
    ctx.strokeStyle = "rgba(255, 210, 77," + (0.9 - phase * 0.75).toFixed(2) + ")";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, 52, 0, Art.TAU);
    ctx.strokeStyle = "rgba(255, 210, 77, 0.85)";
    ctx.setLineDash([9, 7]);
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawCursor(ctx, x, y, t) {
    var r = 30 + Math.sin(t * 5) * 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Art.TAU);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Art.TAU);
    ctx.strokeStyle = "rgba(30, 30, 60, 0.75)";
    ctx.lineWidth = 2;
    ctx.stroke();
    Art.circle(ctx, x, y, 3.4, "#ffffff");
  }

  // ---------- play ----------
  function markAt(panel, x, y) {
    if (state.finished) return;
    var hit = null;
    level().differences.forEach(function (d) {
      if (state.found[d.id]) return;
      var dx = x - d.x, dy = y - d.y;
      if (dx * dx + dy * dy <= d.r * d.r) hit = d;
    });
    if (hit) {
      state.found[hit.id] = performance.now();
      state.score += 100;
      if (state.hintId === hit.id) state.hintId = null;
      SoundBox.found();
      var remain = 10 - foundCount();
      setMessage(hit.label + "! " + (remain ? remain + " to go." : ""));
      if (remain === 0) finishLevel();
    } else {
      state.mistakes += 1;
      state.score = Math.max(0, state.score - 25);
      state.misses.push({ panel: panel, x: x, y: y, at: performance.now() });
      SoundBox.wrong();
      setMessage("Nothing changed there — keep looking!");
    }
    refreshHud();
  }

  function useHint() {
    if (state.finished || state.hintsLeft <= 0) return;
    var unfound = level().differences.filter(function (d) {
      return !state.found[d.id];
    });
    if (!unfound.length) return;
    var pick = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintsLeft -= 1;
    state.score = Math.max(0, state.score - 50);
    state.hintId = pick.id;
    state.hintUntil = performance.now() + 2600;
    SoundBox.hint();
    setMessage("Hint: watch the pulsing ring on both pictures.");
    refreshHud();
  }

  function starsFor() {
    var timeBonus = state.elapsed <= level().parSeconds;
    if (state.mistakes <= 2 && timeBonus) return 3;
    if (state.mistakes <= 5) return 2;
    return 1;
  }

  function finishLevel() {
    state.finished = true;
    var stars = starsFor();
    if (stars > starsEarned[state.levelIndex]) {
      starsEarned[state.levelIndex] = stars;
    }
    SoundBox.win();
    refreshTabs();
    var last = state.levelIndex === LEVELS.length - 1;
    els["overlay-stars"].innerHTML =
      "★".repeat(stars) + '<span class="dim">' + "★".repeat(3 - stars) + "</span>";
    els["overlay-title"].textContent = last ? "You solved every mystery!" :
      level().name + " solved!";
    els["overlay-text"].textContent = last ?
      "All thirty changes found across the market, the harbor and the teahouse. Sharp eyes!" :
      "All ten changes found. The next picture pair is waiting.";
    els["overlay-stats"].innerHTML =
      "<div><b>" + formatTime(state.elapsed) + "</b><span>Time</span></div>" +
      "<div><b>" + state.score + "</b><span>Score</span></div>" +
      "<div><b>" + state.mistakes + "</b><span>Mistakes</span></div>" +
      "<div><b>" + (3 - state.hintsLeft) + "</b><span>Hints used</span></div>";
    els["overlay-next"].textContent = last ? "Back to Night Market" : "Next scene";
    els.overlay.hidden = false;
    setMessage("Scene complete — " + stars + " of 3 stars.");
  }

  // ---------- input ----------
  function panelPoint(canvas, event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * PANEL_W / rect.width,
      y: (event.clientY - rect.top) * PANEL_H / rect.height
    };
  }

  function bindInput() {
    [[leftCanvas, 0], [rightCanvas, 1]].forEach(function (pair) {
      pair[0].addEventListener("pointerdown", function (event) {
        var p = panelPoint(pair[0], event);
        state.cursor = { panel: pair[1], x: p.x, y: p.y, visible: false };
        markAt(pair[1], p.x, p.y);
      });
    });

    els["hint-btn"].addEventListener("click", useHint);
    els["restart-btn"].addEventListener("click", function () {
      SoundBox.click();
      startLevel(state.levelIndex);
    });
    els["sound-btn"].addEventListener("click", function () {
      var on = SoundBox.toggle();
      els["sound-btn"].textContent = "Sound: " + (on ? "on" : "off");
      if (on) SoundBox.click();
    });
    els["overlay-next"].addEventListener("click", function () {
      SoundBox.click();
      startLevel((state.levelIndex + 1) % LEVELS.length);
    });
    els["overlay-replay"].addEventListener("click", function () {
      SoundBox.click();
      startLevel(state.levelIndex);
    });

    document.addEventListener("keydown", function (event) {
      var key = event.key.toLowerCase();
      var step = event.shiftKey ? 42 : 17;
      var moved = true;
      if (key === "arrowleft" || key === "a") state.cursor.x -= step;
      else if (key === "arrowright" || key === "d") state.cursor.x += step;
      else if (key === "arrowup" || key === "w") state.cursor.y -= step;
      else if (key === "arrowdown" || key === "s") state.cursor.y += step;
      else moved = false;

      if (moved) {
        state.cursor.visible = true;
        state.cursor.x = Math.max(14, Math.min(PANEL_W - 14, state.cursor.x));
        state.cursor.y = Math.max(14, Math.min(PANEL_H - 14, state.cursor.y));
        event.preventDefault();
      } else if (key === "enter" || key === " ") {
        state.cursor.visible = true;
        markAt(state.cursor.panel, state.cursor.x, state.cursor.y);
        event.preventDefault();
      } else if (key === "tab") {
        state.cursor.panel = 1 - state.cursor.panel;
        state.cursor.visible = true;
        setMessage(state.cursor.panel ? "Ring is on the twin picture." :
          "Ring is on the original picture.");
        event.preventDefault();
      } else if (key === "h") {
        useHint();
      } else if (key === "r") {
        startLevel(state.levelIndex);
      }
    });
  }

  // Small handle for automated playtests; not used by the game itself.
  window.__game = {
    levels: LEVELS,
    state: function () { return state; },
    startLevel: startLevel,
    markAt: markAt,
    useHint: useHint
  };

  document.addEventListener("DOMContentLoaded", init);
  return { init: init };
})();
