// Scene 1 — Night Market. Painted twice from this one routine; the twin
// (variant 1) flips the ten objects named in levels.js.

"use strict";

function drawMarketScene(ctx, variant, t, ids) {
  var A = Art;
  function changed(id) { return A.alt(variant, ids, id); }
  var W = 600, H = 470;

  // Night sky and rooftops.
  var sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#1b2450");
  sky.addColorStop(0.55, "#2c2a5e");
  sky.addColorStop(1, "#4a2c50");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  var rnd = A.seeded(12345);
  for (var i = 0; i < 90; i++) {
    var sx = rnd() * W, sy = rnd() * 190, sr = 0.8 + rnd() * 1.7;
    var tw = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
    A.circle(ctx, sx, sy, sr, "rgba(255, 244, 200," + (0.35 + 0.6 * tw).toFixed(2) + ")");
  }

  // Moon: crescent in the original, full in the twin. (difference: moon)
  A.circle(ctx, 508, 56, 30, "#f7e7b4");
  A.circle(ctx, 494, 52, 6, "#e8d194");
  A.circle(ctx, 518, 68, 4.5, "#e8d194");
  if (!changed("moon")) A.circle(ctx, 522, 46, 27, "#232a58");

  // Distant rooftops with lit windows.
  ctx.fillStyle = "#232046";
  [[-10, 150, 150, 90], [120, 128, 130, 112], [330, 140, 140, 100], [455, 122, 160, 118]]
    .forEach(function (b) {
      ctx.fillRect(b[0], b[1], b[2], b[3]);
      A.poly(ctx, [[b[0] - 8, b[1]], [b[0] + b[2] / 2, b[1] - 34], [b[0] + b[2] + 8, b[1]]], "#191538");
    });
  var winRnd = A.seeded(777);
  for (var wnd = 0; wnd < 26; wnd++) {
    var wx = 14 + winRnd() * 560, wy = 138 + winRnd() * 74;
    if (wx > 338 && wx < 376 && wy > 132 && wy < 170) continue; // keep the diff window clear
    ctx.fillStyle = winRnd() > 0.45 ? "rgba(255, 205, 110, 0.9)" : "rgba(90, 100, 160, 0.5)";
    ctx.fillRect(wx, wy, 11, 14);
  }
  // One bright window in the middle rooftop.
  ctx.fillStyle = "#ffd27a";
  ctx.fillRect(350, 142, 16, 20);
  ctx.strokeStyle = "#191538";
  ctx.lineWidth = 2;
  ctx.strokeRect(350, 142, 16, 20);
  A.line(ctx, 358, 142, 358, 162, "#191538", 2);

  // Ground: cobbled lane with warm pools of light.
  var ground = ctx.createLinearGradient(0, 330, 0, H);
  ground.addColorStop(0, "#4c3350");
  ground.addColorStop(1, "#33203c");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, W, H - 330);
  var cob = A.seeded(4242);
  for (var c = 0; c < 70; c++) {
    A.ellipse(ctx, cob() * W, 340 + cob() * 122, 13 + cob() * 16, 4.5 + cob() * 3,
      "rgba(255, 210, 150," + (0.05 + cob() * 0.08).toFixed(2) + ")");
  }
  A.ellipse(ctx, 150, 420, 150, 26, "rgba(255, 180, 90, 0.13)");
  A.ellipse(ctx, 460, 420, 150, 26, "rgba(255, 180, 90, 0.13)");

  // Bunting strings across the lane. One flag changes colour. (difference: flag)
  drawBunting(ctx, 6, 66, 300, 104, changed("flag"));
  drawBunting(ctx, 300, 104, 594, 62, false);

  // Lantern strings. The middle lantern turns teal in the twin. (difference: lantern)
  drawLanternString(ctx, 40, 118, 300, 150, t, -1);
  drawLanternString(ctx, 300, 150, 562, 112, t, changed("lantern") ? 0 : -1);

  // The two stalls.
  drawNoodleStall(ctx, changed, t);
  drawFruitStall(ctx, changed, t);

  // Vendor between the stalls; his hat changes colour. (difference: hat)
  A.person(ctx, 300, 330, 1.25, "#2e8b74", "#f2c49b",
    changed("hat") ? "#8e44ad" : "#f2c53d", true);
  // Steam curls from the pot he tends.
  drawSteam(ctx, 268, 352, t);
  A.roundRect(ctx, 238, 356, 62, 34, 8, "#8d99ae");
  A.ellipse(ctx, 269, 358, 31, 7, "#c8d2e0");
  A.ellipse(ctx, 269, 357, 24, 5, "#e8b04b");

  // Cat on a crate; orange in the original, grey in the twin. (difference: cat)
  A.crate(ctx, 428, 398, 58, 44, "#9a6a35");
  A.cat(ctx, 456, 386, 1.15, changed("cat") ? "#9aa3b2" : "#e8913a", true);

  // Foreground props: barrels, sacks, a bicycle wheel, potted plant.
  A.barrel(ctx, 18, 392, 42, 56, "#8a5a2e");
  A.barrel(ctx, 548, 396, 42, 52, "#7a4e28");
  A.ellipse(ctx, 96, 440, 30, 20, "#c9a86a");
  A.ellipse(ctx, 96, 426, 17, 10, "#b8945a");
  A.line(ctx, 96, 418, 96, 410, "#8a6a34", 4);
  ctx.beginPath();
  ctx.arc(540, 356, 26, 0, A.TAU);
  ctx.strokeStyle = "#3a3f52";
  ctx.lineWidth = 5;
  ctx.stroke();
  for (var sp = 0; sp < 6; sp++) {
    var ang = sp * Math.PI / 3;
    A.line(ctx, 540, 356, 540 + 24 * Math.cos(ang), 356 + 24 * Math.sin(ang), "#6b7694", 2);
  }
  A.poly(ctx, [[150, 448], [158, 420], [190, 420], [198, 448]], "#b4552d");
  A.tree(ctx, 174, 424, 0.42, "#2e6b46", "#3f8f5c");

  // Fireflies drifting over the lane.
  var ff = A.seeded(99);
  for (var f = 0; f < 14; f++) {
    var fx = ff() * W + Math.sin(t * 0.9 + f * 2.4) * 12;
    var fy = 250 + ff() * 180 + Math.cos(t * 1.3 + f) * 7;
    A.circle(ctx, fx, fy, 2.1, "rgba(255, 230, 140, 0.85)");
  }
}

function drawBunting(ctx, x1, y1, x2, y2, flipFlag) {
  var A = Art;
  var colors = ["#e8546d", "#f2c53d", "#3fa7a0", "#e8913a", "#7d6fd1", "#e8546d", "#3fa7a0"];
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
  ctx.strokeStyle = "rgba(240, 225, 190, 0.75)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (var i = 0; i < 7; i++) {
    var u = (i + 0.5) / 7;
    var px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2;
    var py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 34) + u * u * y2;
    var col = colors[i];
    if (flipFlag && i === 3) col = "#57c785"; // orange flag turns green
    A.poly(ctx, [[px - 13, py], [px + 13, py], [px, py + 26]], col);
  }
}

function drawLanternString(ctx, x1, y1, x2, y2, t, tealIndex) {
  var A = Art;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 40, x2, y2);
  ctx.strokeStyle = "rgba(30, 24, 40, 0.9)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  var bodies = ["#e8546d", "#f6a93b", "#e8546d", "#f6d13b", "#e8546d"];
  for (var i = 0; i < 5; i++) {
    var u = (i + 0.5) / 5;
    var px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2;
    var py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 40) + u * u * y2;
    var sway = Math.sin(t * 1.6 + i * 1.3 + x1) * 2.5;
    A.line(ctx, px, py, px + sway, py + 13, "#2a2135", 2);
    var body = (i === tealIndex) ? "#2ec4b6" : bodies[i];
    A.lantern(ctx, px + sway, py + 30, 15, body, "rgba(90, 30, 20, 0.45)", true);
  }
}

function drawSteam(ctx, x, y, t) {
  ctx.strokeStyle = "rgba(245, 248, 255, 0.75)";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  [-16, 0, 16].forEach(function (dx, i) {
    ctx.beginPath();
    var rise = (t * 14 + i * 9) % 26;
    ctx.moveTo(x + dx, y - rise * 0.4);
    ctx.bezierCurveTo(x + dx - 7, y - 14 - rise * 0.4, x + dx + 7, y - 26 - rise * 0.4,
      x + dx, y - 40 - rise * 0.4);
    ctx.stroke();
  });
}

// Left stall: noodle stand. Its price sign changes 5 -> 8. (difference: sign)
// The orange pyramid loses its top row in the twin. (difference: oranges)
function drawNoodleStall(ctx, changed, t) {
  var A = Art;
  A.shadow(ctx, 128, 446, 118, 14);
  // Posts and counter.
  ctx.fillStyle = "#6e4520";
  ctx.fillRect(34, 210, 10, 226);
  ctx.fillRect(216, 210, 10, 226);
  A.roundRect(ctx, 26, 356, 208, 20, 5, "#8a5a2e");
  ctx.fillStyle = "#75502c";
  ctx.fillRect(34, 376, 192, 60);
  for (var p = 0; p < 6; p++) A.line(ctx, 66 + p * 32, 378, 66 + p * 32, 434, "rgba(50,32,14,.5)", 3);
  // Striped awning with scalloped edge.
  for (var s = 0; s < 8; s++) {
    ctx.fillStyle = s % 2 ? "#f3e3c2" : "#c73e54";
    ctx.beginPath();
    ctx.moveTo(18 + s * 28, 214);
    ctx.lineTo(46 + s * 28, 214);
    ctx.lineTo(38 + s * 28, 168);
    ctx.lineTo(26 + s * 28, 168);
    ctx.closePath();
    ctx.fill();
    A.circle(ctx, 32 + s * 28, 216, 13, s % 2 ? "#f3e3c2" : "#c73e54");
  }
  A.roundRect(ctx, 16, 158, 228, 13, 6, "#6e4520");
  // Hanging sign with the price.
  A.line(ctx, 84, 224, 84, 240, "#3a2a18", 2.4);
  A.line(ctx, 172, 224, 172, 240, "#3a2a18", 2.4);
  A.roundRect(ctx, 66, 240, 124, 42, 9, "#fff3d6");
  ctx.strokeStyle = "#b4552d";
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 244, 116, 34);
  A.text(ctx, changed("sign") ? "NOODLES 8" : "NOODLES 5", 128, 262, 21, "#a03a24");
  // Cook behind the counter.
  A.person(ctx, 196, 300, 1.05, "#c73e54", "#e8b088", "#f3e3c2", true);
  // Bowls, jars and chopstick pot on the counter.
  [52, 88, 124].forEach(function (bx) {
    A.poly(ctx, [[bx - 15, 344], [bx + 15, 344], [bx + 9, 358], [bx - 9, 358]], "#3f6fb5");
    A.ellipse(ctx, bx, 344, 15, 4.5, "#f6d98a");
  });
  drawSteam(ctx, 88, 338, t);
  A.roundRect(ctx, 150, 326, 17, 30, 4, "#7d6fd1");
  [-5, 0, 5].forEach(function (dx) {
    A.line(ctx, 158 + dx, 328, 154 + dx * 1.7, 306, "#d9b878", 2.6);
  });
  // Orange pyramid on a side crate.
  A.crate(ctx, 38, 402, 74, 40, "#9a6a35");
  var rows = changed("oranges") ? [4, 3] : [4, 3, 2, 1];
  rows.forEach(function (count, r) {
    for (var o = 0; o < count; o++) {
      var ox = 75 + (o - (count - 1) / 2) * 19;
      var oy = 398 - r * 15;
      A.circle(ctx, ox, oy, 10, "#f08c1e");
      A.circle(ctx, ox - 3, oy - 3, 3, "#ffb84d");
      A.ellipse(ctx, ox + 3, oy - 10, 4.5, 2.4, "#3f8f5c");
    }
  });
  // Menu board leaning on the stall.
  A.roundRect(ctx, 196, 392, 44, 54, 5, "#2e4a3a");
  A.text(ctx, "MENU", 218, 406, 12, "#ffe2a1");
  [420, 432].forEach(function (ly, i) {
    A.line(ctx, 204, ly, 204 + (i ? 18 : 26), ly, "rgba(255,243,214,.8)", 3);
  });
}

// Right stall: fruit and flowers. Awning stripes become dots (difference:
// awning), the hanging bell vanishes (difference: bell), and one flower
// bucket changes colour (difference: flowers).
function drawFruitStall(ctx, changed, t) {
  var A = Art;
  A.shadow(ctx, 478, 446, 116, 14);
  ctx.fillStyle = "#6e4520";
  ctx.fillRect(382, 210, 10, 226);
  ctx.fillRect(564, 210, 10, 226);
  A.roundRect(ctx, 374, 356, 208, 20, 5, "#8a5a2e");
  ctx.fillStyle = "#75502c";
  ctx.fillRect(382, 376, 192, 60);
  for (var p = 0; p < 6; p++) A.line(ctx, 414 + p * 32, 378, 414 + p * 32, 434, "rgba(50,32,14,.5)", 3);
  // Awning.
  ctx.beginPath();
  ctx.moveTo(366, 214);
  ctx.lineTo(590, 214);
  ctx.lineTo(578, 168);
  ctx.lineTo(378, 168);
  ctx.closePath();
  ctx.fillStyle = "#2e8b74";
  ctx.fill();
  ctx.save();
  ctx.clip();
  if (changed("awning")) {
    ctx.fillStyle = "#f6f0dc";
    for (var d = 0; d < 9; d++) for (var r2 = 0; r2 < 3; r2++) {
      A.circle(ctx, 386 + d * 26 + (r2 % 2) * 12, 180 + r2 * 15, 5.5, "#f6f0dc");
    }
  } else {
    for (var s = 0; s < 8; s++) {
      if (s % 2) continue;
      ctx.fillStyle = "#f3e3c2";
      ctx.fillRect(374 + s * 28, 164, 15, 54);
    }
  }
  ctx.restore();
  for (var sc = 0; sc < 8; sc++) A.circle(ctx, 380 + sc * 28, 216, 13, sc % 2 ? "#f3e3c2" : "#2e8b74");
  A.roundRect(ctx, 364, 158, 228, 13, 6, "#6e4520");
  // Sign.
  A.roundRect(ctx, 420, 232, 116, 38, 9, "#fff3d6");
  ctx.strokeStyle = "#2e8b74";
  ctx.lineWidth = 3;
  ctx.strokeRect(424, 236, 108, 30);
  A.text(ctx, "FRUIT + TEA", 478, 252, 18, "#1f6b57");
  // Seller with a bun hairstyle.
  A.person(ctx, 414, 302, 1.05, "#e8a13a", "#f2c49b", "#c73e54", true);
  // Fruit piles: apples, melons, grapes.
  pileOf(ctx, 470, 348, "#d94f3d", 11);
  pileOf(ctx, 522, 348, "#7fb069", 12);
  for (var g = 0; g < 9; g++) {
    A.circle(ctx, 556 + (g % 3) * 11 - 11, 330 + Math.floor(g / 3) * 11, 6.5, "#7d6fd1");
  }
  A.line(ctx, 556, 322, 560, 312, "#3f8f5c", 3);
  // Hanging bell under the awning corner.
  if (!changed("bell")) {
    A.line(ctx, 560, 222, 560, 238, "#3a2a18", 2.4);
    A.poly(ctx, [[548, 262], [572, 262], [566, 238], [554, 238]], "#f2c53d");
    A.circle(ctx, 560, 267, 5, "#c9973f");
    A.ellipse(ctx, 560, 262, 12, 3.4, "#d9a92e");
  }
  // Flower buckets in front; the left bouquet turns purple in the twin.
  flowerBucket(ctx, 404, 430, changed("flowers") ? "#9b5de5" : "#e8546d");
  flowerBucket(ctx, 452, 436, "#f6d13b");
  flowerBucket(ctx, 500, 430, "#f08c1e");
  // Paper umbrella leaning nearby.
  A.line(ctx, 352, 446, 372, 372, "#6e4520", 4);
  ctx.beginPath();
  ctx.arc(374, 374, 34, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fillStyle = "#e8546d";
  ctx.fill();
  ctx.strokeStyle = "rgba(120,30,50,.6)";
  ctx.lineWidth = 2;
  [-24, -8, 8, 24].forEach(function (dx) {
    A.line(ctx, 374, 374, 374 + dx, 374 - Math.sqrt(34 * 34 - dx * dx) + 4, "rgba(120,30,50,.6)", 2);
  });
}

function pileOf(ctx, cx, baseY, color, r) {
  var A = Art;
  [[-1.6, 0], [-0.55, 0], [0.55, 0], [1.6, 0], [-1.05, -0.85], [0, -0.85], [1.05, -0.85], [-0.5, -1.65], [0.5, -1.65]]
    .forEach(function (o) {
      var x = cx + o[0] * r, y = baseY + o[1] * r;
      A.circle(ctx, x, y, r, color);
      A.circle(ctx, x - r * 0.32, y - r * 0.32, r * 0.26, "rgba(255,255,255,.45)");
    });
}

function flowerBucket(ctx, x, y, bloom) {
  var A = Art;
  A.poly(ctx, [[x - 17, y - 26], [x + 17, y - 26], [x + 12, y + 8], [x - 12, y + 8]], "#5b7fa6");
  A.ellipse(ctx, x, y - 26, 17, 4.5, "#47688c");
  [[-12, -48], [0, -56], [12, -48], [-6, -40], [7, -41]].forEach(function (o) {
    A.line(ctx, x, y - 26, x + o[0], y + o[1] + 6, "#3f8f5c", 2.6);
    for (var petal = 0; petal < 5; petal++) {
      var ang = petal * A.TAU / 5;
      A.circle(ctx, x + o[0] + 5.5 * Math.cos(ang), y + o[1] + 5.5 * Math.sin(ang), 5, bloom);
    }
    A.circle(ctx, x + o[0], y + o[1], 3.6, "#fff3c4");
  });
}
