// Twin Market Mysteries — tiny synthesized sound effects, no audio files.

"use strict";

var SoundBox = (function () {
  var ctx = null;
  var enabled = true;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gain) {
    if (!enabled || !ensure()) return;
    var t0 = ctx.currentTime + start;
    var osc = ctx.createOscillator();
    var amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(gain || 0.16, t0);
    amp.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function found() {
    tone(880, 0, 0.16, "sine", 0.18);
    tone(1318, 0.09, 0.24, "sine", 0.18);
    tone(1760, 0.18, 0.3, "triangle", 0.12);
  }

  function wrong() {
    tone(196, 0, 0.2, "square", 0.07);
    tone(147, 0.08, 0.26, "square", 0.07);
  }

  function hint() {
    tone(1046, 0, 0.14, "triangle", 0.14);
    tone(1046, 0.18, 0.14, "triangle", 0.14);
    tone(1568, 0.36, 0.26, "triangle", 0.14);
  }

  function click() { tone(660, 0, 0.07, "triangle", 0.08); }

  function win() {
    [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) {
      tone(f, i * 0.13, 0.34, "triangle", 0.16);
    });
  }

  return {
    found: found, wrong: wrong, hint: hint, click: click, win: win,
    toggle: function () { enabled = !enabled; return enabled; },
    isEnabled: function () { return enabled; }
  };
})();
