// Scene 2 — Harbor Dawn. Painted twice from this one routine; the twin
// (variant 1) flips the ten objects named in levels.js.

"use strict";

function drawHarborScene(ctx, variant, t, ids) {
  var A = Art;
  function changed(id) { return A.alt(variant, ids, id); }
  var W = 600, H = 470;

  // Dawn sky.
  var sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#7fb2dd");
  sky.addColorStop(0.55, "#f6c98b");
  sky.addColorStop(1, "#f9e3ae");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 300);
  // Sun with rays low over the water.
  A.circle(ctx, 150, 238, 62, "rgba(255, 214, 130, 0.45)");
  A.circle(ctx, 150, 238, 38, "#ffdf8e");
  A.circle(ctx, 150, 238, 38, "rgba(255,240,190,0.0)");
  ctx.strokeStyle = "rgba(255, 190, 90, 0.8)";
  ctx.lineWidth = 4;
  for (var ray = 0; ray < 8; ray++) {
    var ra = ray * A.TAU / 8 + 0.2;
    A.line(ctx, 150 + 46 * Math.cos(ra), 238 + 46 * Math.sin(ra),
      150 + 58 * Math.cos(ra), 238 + 58 * Math.sin(ra), "rgba(255,190,90,.8)", 4);
  }
  // Clouds.
  drawCloud(ctx, 92, 66, 1.0, "#fff6e8");
  drawCloud(ctx, 330, 48, 0.8, "#ffeedd");
  drawCloud(ctx, 486, 84, 0.65, "#fff6e8");
  drawCloud(ctx, 238, 108, 0.55, "rgba(255,244,224,.85)");

  // Seagulls; one extra gull vanishes in the twin. (difference: gull)
  drawGull(ctx, 70, 128, 1, t);
  drawGull(ctx, 196, 84, 0.8, t + 1);
  drawGull(ctx, 420, 128, 0.9, t + 2);
  if (!changed("gull")) drawGull(ctx, 118, 168, 1.15, t + 3);

  // Distant headland.
  A.poly(ctx, [[0, 300], [0, 252], [90, 232], [190, 262], [250, 300]], "#6d8aa8");
  A.poly(ctx, [[0, 300], [0, 272], [80, 256], [170, 280], [220, 300]], "#587a9c");
  A.pine(ctx, 52, 258, 0.5, "#2e5b4a", "#3c7a5e");
  A.pine(ctx, 92, 250, 0.62, "#2e5b4a", "#3c7a5e");
  A.pine(ctx, 132, 262, 0.45, "#2e5b4a", "#3c7a5e");

  // Sea with moving wavelets and sun glitter.
  var sea = ctx.createLinearGradient(0, 296, 0, 410);
  sea.addColorStop(0, "#4d94b8");
  sea.addColorStop(1, "#2c6b96");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 296, W, 114);
  var wr = A.seeded(31337);
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  for (var wv = 0; wv < 46; wv++) {
    var wx = wr() * W, wy = 306 + wr() * 96, wl = 14 + wr() * 26;
    var drift = Math.sin(t * 1.4 + wv * 1.9) * 4;
    ctx.beginPath();
    ctx.arc(wx + drift, wy, wl / 2, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  for (var gl = 0; gl < 16; gl++) {
    var gx = 104 + wr() * 96, gy = 304 + gl * 6.4;
    A.line(ctx, gx, gy, gx + 16 + wr() * 22, gy, "rgba(255, 224, 150, 0.75)", 3);
  }

  drawLighthouse(ctx, changed, t);
  drawBigSailboat(ctx, changed, t);
  drawSmallBoat(ctx, changed, t);

  // Buoy bobbing near the dock; red turns yellow. (difference: buoy)
  var bobY = Math.sin(t * 2.1) * 3;
  A.poly(ctx, [[182, 402 + bobY], [210, 402 + bobY], [202, 374 + bobY], [190, 374 + bobY]],
    changed("buoy") ? "#f2c53d" : "#d94f3d");
  ctx.fillStyle = "#fff6e8";
  ctx.fillRect(186, 388 + bobY, 20, 7);
  A.circle(ctx, 196, 368 + bobY, 6, changed("buoy") ? "#d94f3d" : "#f2c53d");
  A.ellipse(ctx, 196, 406 + bobY, 24, 5, "rgba(255,255,255,.35)");

  // Wooden dock across the foreground.
  ctx.fillStyle = "#8a6238";
  ctx.fillRect(0, 408, W, 62);
  for (var pl = 0; pl < 10; pl++) {
    ctx.fillStyle = pl % 2 ? "#966e40" : "#7d5830";
    ctx.fillRect(pl * 60, 408, 58, 62);
  }
  ctx.fillStyle = "rgba(60,38,16,.55)";
  ctx.fillRect(0, 408, W, 5);
  var nail = A.seeded(5150);
  for (var n = 0; n < 30; n++) A.circle(ctx, nail() * W, 418 + nail() * 44, 2, "rgba(50,34,16,.7)");

  drawDockProps(ctx, changed, t);
}

function drawCloud(ctx, x, y, s, fill) {
  var A = Art;
  A.ellipse(ctx, x, y, 46 * s, 17 * s, fill);
  A.circle(ctx, x - 26 * s, y + 2 * s, 17 * s, fill);
  A.circle(ctx, x + 4 * s, y - 10 * s, 22 * s, fill);
  A.circle(ctx, x + 30 * s, y + 2 * s, 15 * s, fill);
}

function drawGull(ctx, x, y, s, t) {
  var flap = Math.sin(t * 5 + x) * 5;
  ctx.strokeStyle = "#3d4a63";
  ctx.lineWidth = 3 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 13 * s, y + flap * s, 13 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 13 * s, y + flap * s, 13 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
  Art.ellipse(ctx, x, y + 2 * s, 8 * s, 4.5 * s, "#ffffff");
  Art.poly(ctx, [[x + 7 * s, y], [x + 14 * s, y + 2 * s], [x + 7 * s, y + 4 * s]], "#f08c1e");
}

// Lighthouse on rocks; its stripes turn teal in the twin. (difference: lighthouse)
function drawLighthouse(ctx, changed, t) {
  var A = Art;
  A.poly(ctx, [[452, 410], [478, 356], [548, 348], [590, 410]], "#5d6b82");
  A.poly(ctx, [[478, 410], [500, 368], [556, 364], [584, 410]], "#4b5870");
  A.ellipse(ctx, 520, 404, 62, 9, "rgba(255,255,255,.4)");
  var stripe = changed("lighthouse") ? "#2e8b74" : "#d94f3d";
  // Tapered tower with three stripes.
  var bands = [352, 306, 260];
  ctx.fillStyle = "#f6f0dc";
  A.poly(ctx, [[492, 362], [500, 226], [532, 226], [542, 362]], "#f6f0dc");
  bands.forEach(function (yBot) {
    var yTop = yBot - 24;
    var halfTop = 17 + (362 - yTop) * 0.055, halfBot = 17 + (362 - yBot) * 0.055;
    A.poly(ctx, [[516 - halfBot, yBot], [516 - halfTop, yTop],
                 [516 + halfTop, yTop], [516 + halfBot, yBot]], stripe);
  });
  // Door and windows.
  A.roundRect(ctx, 507, 326, 18, 34, 8, "#4c3319");
  A.circle(ctx, 516, 292, 7, "#33415e");
  A.circle(ctx, 516, 252, 7, "#33415e");
  // Lamp room with rotating glow.
  A.roundRect(ctx, 496, 196, 40, 32, 4, "#33415e");
  A.roundRect(ctx, 503, 202, 26, 20, 3, "#ffe9a8");
  var glowA = 0.35 + 0.2 * Math.sin(t * 1.8);
  A.poly(ctx, [[503, 212], [420, 186], [420, 240]], "rgba(255,233,168," + glowA.toFixed(2) + ")");
  A.poly(ctx, [[492, 198], [516, 172], [540, 198]], "#33415e");
  A.circle(ctx, 516, 170, 5, "#d94f3d");
  // Keeper's hut at the base.
  A.roundRect(ctx, 452, 330, 52, 38, 4, "#e8dcc0");
  A.poly(ctx, [[446, 332], [478, 308], [510, 332]], "#a03a24");
  A.roundRect(ctx, 470, 342, 15, 26, 3, "#4c3319");
  ctx.fillStyle = "#ffd27a";
  ctx.fillRect(456, 340, 11, 11);
}

// Big sailboat. Sail emblem sun -> star (difference: emblem), mast flag
// flips direction (difference: flag).
function drawBigSailboat(ctx, changed, t) {
  var A = Art;
  var bob = Math.sin(t * 1.7) * 2.6;
  var x = 268, deckY = 356 + bob;
  A.ellipse(ctx, x + 6, 398, 118, 10, "rgba(255,255,255,.32)");
  // Mast and rigging.
  A.line(ctx, x, deckY, x, 128 + bob, "#5a3d22", 5);
  A.line(ctx, x, 140 + bob, x - 96, deckY - 4, "rgba(60,50,40,.65)", 2);
  A.line(ctx, x, 140 + bob, x + 104, deckY - 4, "rgba(60,50,40,.65)", 2);
  // Flag at the mast top.
  var dir = changed("flag") ? -1 : 1;
  var wave = Math.sin(t * 6) * 3;
  A.poly(ctx, [[x, 128 + bob], [x + dir * 38, 136 + bob + wave], [x, 146 + bob]], "#e8546d");
  // Main sail (left of mast) with emblem.
  ctx.beginPath();
  ctx.moveTo(x - 6, 150 + bob);
  ctx.quadraticCurveTo(x - 88, 240 + bob, x - 82, deckY - 14);
  ctx.lineTo(x - 6, deckY - 14);
  ctx.closePath();
  ctx.fillStyle = "#fdf6e0";
  ctx.fill();
  ctx.strokeStyle = "#d9c9a0";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  if (changed("emblem")) {
    drawStar(ctx, x - 42, 252 + bob, 21, "#e8a13a");
  } else {
    A.circle(ctx, x - 42, 252 + bob, 17, "#f2a93b");
    ctx.strokeStyle = "#e07b2a";
    ctx.lineWidth = 3.4;
    for (var r = 0; r < 8; r++) {
      var ang = r * A.TAU / 8;
      A.line(ctx, x - 42 + 21 * Math.cos(ang), 252 + bob + 21 * Math.sin(ang),
        x - 42 + 28 * Math.cos(ang), 252 + bob + 28 * Math.sin(ang), "#e07b2a", 3.4);
    }
  }
  // Fore sail (right of mast), striped.
  ctx.beginPath();
  ctx.moveTo(x + 7, 162 + bob);
  ctx.quadraticCurveTo(x + 78, 248 + bob, x + 88, deckY - 14);
  ctx.lineTo(x + 7, deckY - 14);
  ctx.closePath();
  ctx.fillStyle = "#f6e8c8";
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "#3f7f9e";
  [196, 246, 296].forEach(function (sy) { ctx.fillRect(x, sy + bob, 96, 17); });
  ctx.restore();
  ctx.strokeStyle = "#d9c9a0";
  ctx.stroke();
  // Hull.
  A.poly(ctx, [[x - 108, deckY], [x + 112, deckY], [x + 84, deckY + 38], [x - 76, deckY + 38]], "#8a4a2a");
  ctx.fillStyle = "#a85f36";
  ctx.fillRect(x - 108, deckY, 220, 10);
  A.poly(ctx, [[x - 108, deckY], [x - 122, deckY - 16], [x - 96, deckY]], "#6e3a1e");
  var holes = 4;
  for (var p = 0; p < holes; p++) {
    var px = x - 58 + p * 38;
    A.circle(ctx, px, deckY + 23, 8.5, "#f6d98a");
    A.circle(ctx, px, deckY + 23, 5.5, "#33415e");
  }
  // Sailor waving from the deck.
  A.person(ctx, x + 58, deckY - 42, 0.92, "#3f6fb5", "#e8b088", "#f3e3c2", true);
  // Crates and a coiled rope on deck.
  A.crate(ctx, x - 74, deckY - 30, 34, 30, "#9a6a35");
  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 4;
  [13, 9, 5].forEach(function (rr) {
    ctx.beginPath();
    ctx.arc(x + 24, deckY - 8, rr, 0, A.TAU);
    ctx.stroke();
  });
}

function drawStar(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (var i = 0; i < 10; i++) {
    var ang = -Math.PI / 2 + i * Math.PI / 5;
    var rad = i % 2 ? r * 0.45 : r;
    var px = x + rad * Math.cos(ang), py = y + rad * Math.sin(ang);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

// Small rowing boat; its sail-less mast carries a lantern that is lit in the
// original and dark in the twin. (difference: boatlamp)
function drawSmallBoat(ctx, changed, t) {
  var A = Art;
  var bob = Math.sin(t * 2.3 + 2) * 3;
  var x = 400, y = 382 + bob;
  A.ellipse(ctx, x, y + 26, 62, 7, "rgba(255,255,255,.3)");
  A.poly(ctx, [[x - 58, y], [x + 58, y], [x + 40, y + 24], [x - 40, y + 24]], "#2e7d6b");
  ctx.fillStyle = "#3f9c86";
  ctx.fillRect(x - 58, y - 6, 116, 8);
  A.line(ctx, x + 30, y - 6, x + 30, y - 62, "#5a3d22", 4);
  A.line(ctx, x + 30, y - 62, x + 46, y - 62, "#5a3d22", 3.4);
  if (changed("boatlamp")) {
    A.roundRect(ctx, x + 38, y - 62, 16, 20, 4, "#5d6b82");
    A.roundRect(ctx, x + 41, y - 58, 10, 12, 2, "#3d4a63");
  } else {
    A.lantern(ctx, x + 46, y - 50, 11, "#f6a93b", "rgba(90,40,10,.5)", true);
  }
  // Rower with an oar in the water.
  A.person(ctx, x - 14, y - 40, 0.95, "#c73e54", "#f2c49b", "#f2c53d", true);
  A.line(ctx, x - 2, y - 22, x + 34, y + 16, "#8a6238", 4.4);
  A.ellipse(ctx, x + 38, y + 19, 9, 4, "#a97a44");
  // Fish basket.
  A.poly(ctx, [[x - 48, y - 18], [x - 22, y - 18], [x - 26, y - 2], [x - 44, y - 2]], "#c9a86a");
  A.ellipse(ctx, x - 35, y - 20, 13, 5, "#9fc6d8");
  A.poly(ctx, [[x - 24, y - 20], [x - 16, y - 26], [x - 16, y - 14]], "#7fb2cc");
}

// Dock foreground: crate stack loses one crate (difference: crates), the
// fish sign changes 3 -> 9 (difference: sign), the life ring turns blue
// (difference: lifering).
function drawDockProps(ctx, changed, t) {
  var A = Art;
  // Crate stack, left.
  A.crate(ctx, 34, 414, 52, 44, "#9a6a35");
  A.crate(ctx, 92, 414, 52, 44, "#8a5f30");
  A.crate(ctx, 63, 372, 52, 44, "#a9743f");
  if (!changed("crates")) A.crate(ctx, 63, 330, 52, 44, "#96662f");
  // Barrels and sacks, right of the stack.
  A.barrel(ctx, 168, 404, 40, 54, "#8a5a2e");
  A.barrel(ctx, 212, 412, 36, 46, "#7a4e28");
  A.ellipse(ctx, 282, 442, 28, 18, "#c9a86a");
  A.ellipse(ctx, 282, 429, 15, 9, "#b8945a");
  // Fisherman mending a net; his shirt turns orange. (difference: shirt)
  A.person(ctx, 348, 404, 1.18, changed("shirt") ? "#e8730c" : "#3f6fb5", "#e8b088", "#f3e3c2", true);
  ctx.strokeStyle = "rgba(240,240,220,.75)";
  ctx.lineWidth = 1.8;
  for (var nx = 0; nx < 5; nx++) {
    A.line(ctx, 386 + nx * 13, 420, 392 + nx * 13, 458, "rgba(240,240,220,.75)", 1.8);
    A.line(ctx, 386, 424 + nx * 8, 446, 420 + nx * 8, "rgba(240,240,220,.75)", 1.8);
  }
  // Fish sign on a post.
  A.line(ctx, 478, 458, 478, 392, "#5a3d22", 6);
  A.roundRect(ctx, 430, 352, 96, 42, 9, "#fff3d6");
  ctx.strokeStyle = "#2c6b96";
  ctx.lineWidth = 3;
  ctx.strokeRect(434, 356, 88, 34);
  A.text(ctx, changed("sign") ? "FISH 9" : "FISH 3", 478, 374, 22, "#1f567a");
  // Life ring hanging on the post.
  var ringCol = changed("lifering") ? "#3f6fb5" : "#d94f3d";
  A.circle(ctx, 540, 404, 24, "#fdf6e0");
  ctx.strokeStyle = ringCol;
  ctx.lineWidth = 11;
  [0.4, 1.97, 3.54, 5.11].forEach(function (ang) {
    ctx.beginPath();
    ctx.arc(540, 404, 18.5, ang, ang + 0.75);
    ctx.stroke();
  });
  A.circle(ctx, 540, 404, 12, "#8a6238");
  // Anchor leaning on a barrel.
  {
    ctx.strokeStyle = "#3d4a63";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    A.line(ctx, 150, 402, 150, 452, "#3d4a63", 6);
    A.line(ctx, 132, 416, 168, 416, "#3d4a63", 5);
    ctx.beginPath();
    ctx.arc(150, 440, 19, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
    A.poly(ctx, [[128, 438], [140, 428], [142, 444]], "#3d4a63");
    A.poly(ctx, [[172, 438], [160, 428], [158, 444]], "#3d4a63");
    A.circle(ctx, 150, 396, 7, "#3d4a63");
    A.circle(ctx, 150, 396, 3.4, "#f9e3ae");
  }
  // Cat asleep on the dock, same in both pictures.
  A.cat(ctx, 424, 446, 0.95, "#e8913a", true);
}
