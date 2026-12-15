// Scene 3 — Mountain Teahouse. Painted twice from this one routine; the twin
// (variant 1) flips the ten objects named in levels.js.

"use strict";

function drawTeahouseScene(ctx, variant, t, ids) {
  var A = Art;
  function changed(id) { return A.alt(variant, ids, id); }
  var W = 600, H = 470;

  // Misty morning sky.
  var sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#a8c8e0");
  sky.addColorStop(0.5, "#d8e8d8");
  sky.addColorStop(1, "#f2e8c8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  A.circle(ctx, 84, 62, 44, "rgba(255,236,180,.55)");
  A.circle(ctx, 84, 62, 27, "#ffedb8");
  drawCloud(ctx, 250, 52, 0.8, "rgba(255,255,255,.9)");
  drawCloud(ctx, 470, 96, 0.62, "rgba(255,255,255,.8)");

  // Crane gliding past; gone in the twin. (difference: crane)
  if (!changed("crane")) drawCrane(ctx, 462, 64, t);
  drawCrane(ctx, 372, 118, t + 2);

  // Layered mountains. The tall peak loses its snow cap. (difference: snow)
  A.poly(ctx, [[-20, 300], [110, 96], [250, 300]], "#7d9bb5");
  if (!changed("snow")) {
    A.poly(ctx, [[110, 96], [82, 142], [98, 134], [112, 150], [126, 132], [140, 144]], "#ffffff");
  }
  A.poly(ctx, [[150, 300], [330, 128], [500, 300]], "#6b8cae");
  A.poly(ctx, [[330, 128], [306, 164], [322, 156], [336, 172], [350, 154], [360, 166]], "#f4f9ff");
  A.poly(ctx, [[400, 300], [530, 160], [640, 300]], "#87a8bf");
  // Mist bands.
  ctx.fillStyle = "rgba(255,255,255,.4)";
  A.ellipse(ctx, 150, 238, 190, 17, "rgba(255,255,255,.4)");
  A.ellipse(ctx, 470, 268, 200, 15, "rgba(255,255,255,.35)");

  // Waterfall spilling from the left peak into the stream.
  var fall = ctx.createLinearGradient(0, 210, 0, 400);
  fall.addColorStop(0, "rgba(210,240,255,.95)");
  fall.addColorStop(1, "rgba(150,210,240,.9)");
  ctx.fillStyle = fall;
  ctx.beginPath();
  ctx.moveTo(52, 216);
  ctx.quadraticCurveTo(66, 310, 58, 402);
  ctx.lineTo(96, 402);
  ctx.quadraticCurveTo(88, 310, 92, 216);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 2.6;
  for (var streak = 0; streak < 4; streak++) {
    var sx = 62 + streak * 9;
    var off = (t * 46 + streak * 30) % 60;
    A.line(ctx, sx, 232 + off, sx - 2, 268 + off, "rgba(255,255,255,.85)", 2.6);
    A.line(ctx, sx, 312 + off, sx - 2, 348 + off, "rgba(255,255,255,.7)", 2.6);
  }
  A.ellipse(ctx, 76, 406, 44, 10, "rgba(255,255,255,.75)");

  // Meadow and stream.
  var meadow = ctx.createLinearGradient(0, 300, 0, H);
  meadow.addColorStop(0, "#79a95e");
  meadow.addColorStop(1, "#4f7d40");
  ctx.fillStyle = meadow;
  ctx.fillRect(0, 300, W, H - 300);
  var grass = A.seeded(2468);
  ctx.strokeStyle = "rgba(40,90,40,.55)";
  ctx.lineWidth = 2;
  for (var g = 0; g < 60; g++) {
    var gx = grass() * W, gy = 330 + grass() * 132;
    A.line(ctx, gx, gy, gx - 3, gy - 9, "rgba(40,90,40,.55)", 2);
    A.line(ctx, gx, gy, gx + 3, gy - 10, "rgba(52,110,48,.55)", 2);
  }
  // Flowers sprinkled in the grass.
  var fl = A.seeded(1357);
  var petalCols = ["#e8546d", "#f6d13b", "#ffffff", "#e8a1c8"];
  for (var f = 0; f < 26; f++) {
    A.circle(ctx, fl() * W, 340 + fl() * 118, 3.2, petalCols[f % 4]);
  }
  // Stream across the bottom.
  var stream = ctx.createLinearGradient(0, 402, 0, H);
  stream.addColorStop(0, "#7fc4d8");
  stream.addColorStop(1, "#4d94b8");
  ctx.fillStyle = stream;
  ctx.beginPath();
  ctx.moveTo(0, 414);
  ctx.quadraticCurveTo(200, 396, 400, 412);
  ctx.quadraticCurveTo(520, 422, 600, 410);
  ctx.lineTo(600, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 2.4;
  for (var wv = 0; wv < 12; wv++) {
    var wx = 30 + wv * 48 + Math.sin(t * 2 + wv * 2.2) * 5;
    ctx.beginPath();
    ctx.arc(wx, 434 + (wv % 3) * 12, 15, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  // Koi fish under the surface.
  drawKoi(ctx, 150 + Math.sin(t * 0.8) * 14, 442, "#e8730c");
  drawKoi(ctx, 452 + Math.cos(t * 0.7) * 16, 450, "#f2f2f2");

  drawTeahouse(ctx, changed, t);
  drawGardenProps(ctx, changed, t);
}

function drawCrane(ctx, x, y, t) {
  var A = Art;
  var flap = Math.sin(t * 3.4 + x) * 6;
  A.ellipse(ctx, x, y, 17, 6, "#ffffff");
  A.line(ctx, x + 14, y - 2, x + 30, y - 10, "#ffffff", 5);
  A.circle(ctx, x + 32, y - 11, 4.6, "#ffffff");
  A.circle(ctx, x + 32, y - 14, 2.6, "#d94f3d");
  A.poly(ctx, [[x + 36, y - 11], [x + 48, y - 9], [x + 36, y - 7]], "#3d3d3d");
  A.poly(ctx, [[x - 4, y], [x - 26, y - 16 - flap], [x + 8, y - 4]], "#eef2f5");
  A.poly(ctx, [[x - 16, y + 2], [x - 34, y + 6], [x - 14, y + 7]], "#3d4a63");
}

function drawKoi(ctx, x, y, color) {
  var A = Art;
  A.ellipse(ctx, x, y, 17, 6.5, color);
  A.poly(ctx, [[x - 15, y], [x - 26, y - 7], [x - 26, y + 7]], color);
  A.circle(ctx, x + 10, y - 2, 1.8, "#26303a");
  A.circle(ctx, x - 2, y + 1, 4, "rgba(255,255,255,.55)");
}

// The teahouse itself: tiled roof turns teal (difference: roof), the round
// window becomes square (difference: window), the hanging lantern turns
// pink (difference: lantern), and the sign flips OPEN -> CLOSED
// (difference: sign).
function drawTeahouse(ctx, changed, t) {
  var A = Art;
  var x = 196, y = 238; // house body top-left
  A.shadow(ctx, 318, 402, 150, 15);
  // Walls with timber framing.
  A.roundRect(ctx, x, y, 244, 152, 6, "#f3e8cf");
  ctx.strokeStyle = "#7a5a34";
  ctx.lineWidth = 5;
  ctx.strokeRect(x + 3, y + 3, 238, 146);
  [x + 60, x + 122, x + 184].forEach(function (vx) {
    A.line(ctx, vx, y + 4, vx, y + 148, "#7a5a34", 4.4);
  });
  A.line(ctx, x + 4, y + 76, x + 240, y + 76, "#7a5a34", 4.4);
  // Sliding door with paper panels.
  A.roundRect(ctx, x + 128, y + 80, 52, 70, 4, "#fdf6e0");
  ctx.strokeStyle = "#7a5a34";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 128, y + 80, 52, 70);
  A.line(ctx, x + 154, y + 80, x + 154, y + 150, "#7a5a34", 3);
  A.line(ctx, x + 128, y + 103, x + 180, y + 103, "#7a5a34", 2.4);
  A.line(ctx, x + 128, y + 127, x + 180, y + 127, "#7a5a34", 2.4);
  // Noren curtain over the door.
  for (var n = 0; n < 3; n++) {
    ctx.fillStyle = n === 1 ? "#c73e54" : "#33415e";
    ctx.fillRect(x + 126 + n * 19, y + 58, 17, 30);
  }
  A.circle(ctx, x + 154, y + 73, 6, "#f6d98a");
  // Window: round in the original, square in the twin.
  if (changed("window")) {
    A.roundRect(ctx, x + 30, y + 26, 46, 46, 4, "#bfe0ea");
    ctx.strokeStyle = "#7a5a34";
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 30, y + 26, 46, 46);
    A.line(ctx, x + 53, y + 26, x + 53, y + 72, "#7a5a34", 3);
    A.line(ctx, x + 30, y + 49, x + 76, y + 49, "#7a5a34", 3);
  } else {
    A.circle(ctx, x + 53, y + 49, 25, "#bfe0ea");
    ctx.beginPath();
    ctx.arc(x + 53, y + 49, 25, 0, A.TAU);
    ctx.strokeStyle = "#7a5a34";
    ctx.lineWidth = 4.4;
    ctx.stroke();
    A.line(ctx, x + 53, y + 24, x + 53, y + 74, "#7a5a34", 3);
    A.line(ctx, x + 28, y + 49, x + 78, y + 49, "#7a5a34", 3);
  }
  // Small square window, same in both.
  A.roundRect(ctx, x + 196, y + 28, 34, 34, 4, "#ffe9a8");
  ctx.strokeStyle = "#7a5a34";
  ctx.lineWidth = 3.4;
  ctx.strokeRect(x + 196, y + 28, 34, 34);
  // Roof: wide tiled hip roof.
  var roofCol = changed("roof") ? "#2e8b74" : "#b5452f";
  var roofDark = changed("roof") ? "#1f6b57" : "#8f3524";
  A.poly(ctx, [[x - 34, y + 6], [x + 40, y - 58], [x + 204, y - 58], [x + 278, y + 6]], roofCol);
  A.poly(ctx, [[x - 34, y + 6], [x + 278, y + 6], [x + 262, y + 20], [x - 18, y + 20]], roofDark);
  ctx.strokeStyle = "rgba(60,20,10,.35)";
  ctx.lineWidth = 2.4;
  for (var tile = 0; tile < 9; tile++) {
    var tx = x - 6 + tile * 30;
    A.line(ctx, tx + 22, y - 52, tx, y + 4, "rgba(60,20,10,.35)", 2.4);
  }
  A.roundRect(ctx, x + 34, y - 68, 176, 14, 7, roofDark);
  A.circle(ctx, x + 34, y - 61, 8, roofDark);
  A.circle(ctx, x + 210, y - 61, 8, roofDark);
  // Hanging lantern by the door.
  var sway = Math.sin(t * 1.9) * 2.4;
  A.line(ctx, x + 206, y + 18, x + 206 + sway, y + 34, "#4c3319", 2.4);
  A.lantern(ctx, x + 206 + sway, y + 52, 16,
    changed("lantern") ? "#f28bb4" : "#f6d13b", "rgba(120,70,10,.45)", true);
  // Wooden sign by the path.
  A.line(ctx, 470, 402, 470, 348, "#5a3d22", 6);
  A.roundRect(ctx, 424, 312, 92, 40, 9, "#fff3d6");
  ctx.strokeStyle = "#7a5a34";
  ctx.lineWidth = 3;
  ctx.strokeRect(428, 316, 84, 32);
  A.text(ctx, changed("sign") ? "CLOSED" : "OPEN", 470, 333, changed("sign") ? 17 : 21,
    changed("sign") ? "#a03a24" : "#2e7d46");
  // Host in the doorway.
  A.person(ctx, x + 96, y + 108, 1.05, "#7d6fd1", "#f2c49b", "#f3e3c2", true);
  // Porch deck.
  ctx.fillStyle = "#9a6a35";
  ctx.fillRect(x - 14, y + 150, 272, 14);
  for (var d = 0; d < 9; d++) A.line(ctx, x + 6 + d * 30, y + 151, x + 6 + d * 30, y + 163, "rgba(60,38,16,.5)", 3);
}

// Garden foreground: an extra pine (difference: pine), the teapot turns
// green (difference: teapot), the porch cat turns white (difference: cat),
// and one stepping stone is gone (difference: stones).
function drawGardenProps(ctx, changed, t) {
  var A = Art;
  // Pines framing the house.
  A.pine(ctx, 150, 392, 1.5, "#2e5b4a", "#3c7a5e");
  A.pine(ctx, 512, 386, 1.35, "#2e5b4a", "#3c7a5e");
  A.pine(ctx, 556, 404, 1.0, "#35684f", "#478a66");
  if (!changed("pine")) A.pine(ctx, 104, 410, 1.05, "#35684f", "#478a66");
  // Cherry tree with pink blossom, right side.
  A.tree(ctx, 548, 330, 0.85, "#e8a1c8", "#f4c3da");
  var bl = A.seeded(8642);
  for (var b = 0; b < 16; b++) {
    var bx = 500 + bl() * 96, by = 300 + bl() * 90 + Math.sin(t * 1.2 + b) * 3;
    A.circle(ctx, bx, by, 3.4, "rgba(244,180,210,.9)");
  }
  // Bamboo fence, left.
  for (var bf = 0; bf < 7; bf++) {
    var fx = 18 + bf * 15;
    ctx.fillStyle = bf % 2 ? "#a8b86a" : "#97a85a";
    ctx.fillRect(fx, 356 - (bf % 3) * 5, 9, 58);
    ctx.fillStyle = "rgba(80,100,40,.7)";
    ctx.fillRect(fx, 372 - (bf % 3) * 5, 9, 3);
    ctx.fillRect(fx, 392 - (bf % 3) * 5, 9, 3);
  }
  A.line(ctx, 14, 378, 122, 378, "#6e7d3a", 4);
  // Stone lantern by the path.
  A.roundRect(ctx, 452, 392, 12, 34, 3, "#8d99ae");
  A.roundRect(ctx, 442, 368, 32, 26, 5, "#a8b4c4");
  A.roundRect(ctx, 450, 374, 16, 14, 3, "#ffe9a8");
  A.poly(ctx, [[438, 370], [458, 352], [478, 370]], "#6b7694");
  A.circle(ctx, 458, 350, 4.5, "#6b7694");
  // Low tea table on the grass with teapot and cups.
  A.shadow(ctx, 300, 446, 74, 10);
  A.roundRect(ctx, 238, 420, 124, 13, 6, "#7a4e28");
  ctx.fillStyle = "#5f3c1e";
  ctx.fillRect(252, 433, 10, 16);
  ctx.fillRect(338, 433, 10, 16);
  var potCol = changed("teapot") ? "#3f9c5c" : "#3f6fb5";
  A.ellipse(ctx, 292, 408, 25, 17, potCol);
  A.circle(ctx, 292, 393, 6, potCol);
  A.poly(ctx, [[314, 402], [334, 392], [316, 414]], potCol);
  ctx.beginPath();
  ctx.arc(266, 406, 11, Math.PI * 0.6, Math.PI * 1.5);
  ctx.strokeStyle = potCol;
  ctx.lineWidth = 5;
  ctx.stroke();
  drawSteam(ctx, 292, 388, t);
  [252, 330].forEach(function (cx) {
    A.poly(ctx, [[cx - 11, 410], [cx + 11, 410], [cx + 7, 421], [cx - 7, 421]], "#fdf6e0");
    A.ellipse(ctx, cx, 410, 11, 3.4, "#c8a24b");
  });
  // Guest kneeling at the table.
  A.person(ctx, 196, 408, 1.0, "#c73e54", "#e8b088", "#f2c53d", true);
  // Porch cat; black in the original, white in the twin.
  A.cat(ctx, 404, 392, 1.05, changed("cat") ? "#f4f4f4" : "#33303e", false);
  // Stepping stones across the stream.
  var stones = changed("stones") ? [150, 250, 350] : [150, 215, 285, 355];
  stones.forEach(function (sx, i) {
    A.ellipse(ctx, sx, 438 + (i % 2) * 8, 27, 10, "#8d99ae");
    A.ellipse(ctx, sx - 4, 435 + (i % 2) * 8, 19, 7, "#a8b4c4");
  });
  // Wood pile and water bucket by the house.
  [0, 1, 2].forEach(function (row) {
    for (var log = 0; log < 3 - (row === 2 ? 1 : 0); log++) {
      var lx = 128 + log * 24 + row * 11, ly = 398 - row * 17;
      A.circle(ctx, lx, ly, 10.5, "#a9743f");
      A.circle(ctx, lx, ly, 6, "#c99a5e");
      A.circle(ctx, lx, ly, 2.4, "#8a5f30");
    }
  });
  A.poly(ctx, [[508, 420], [540, 420], [534, 448], [514, 448]], "#5b7fa6");
  A.ellipse(ctx, 524, 420, 16, 4.5, "#bfe0ea");
}
