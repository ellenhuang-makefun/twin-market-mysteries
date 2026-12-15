// Twin Market Mysteries — small canvas drawing helpers shared by every scene.
// A scene is painted twice: variant 0 is the original, variant 1 is the twin.
// Each hidden change has an id; a scene asks alt(variant, "id") before painting
// the changed object, so both panels share one painting routine and can never
// drift apart anywhere else.

"use strict";

var Art = (function () {
  var TAU = Math.PI * 2;

  function alt(variant, changedIds, id) {
    return variant === 1 && changedIds.indexOf(id) !== -1;
  }

  // Deterministic pseudo-random from a seed, so stars and speckles land in the
  // exact same place on both panels and in every frame.
  function seeded(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function circle(ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function roundRect(ctx, x, y, w, h, r, fill) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(ctx, x1, y1, x2, y2, stroke, width) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width || 2;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function poly(ctx, points, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (var i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function text(ctx, str, x, y, size, fill, align, weight) {
    ctx.font = (weight || "bold") + " " + size + "px Georgia, serif";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fill;
    ctx.fillText(str, x, y);
  }

  // Soft contact shadow under stalls, boats and houses.
  function shadow(ctx, x, y, rx, ry) {
    ellipse(ctx, x, y, rx, ry, "rgba(10, 8, 30, 0.28)");
  }

  // A glowing paper lantern with ribs and a tassel.
  function lantern(ctx, x, y, r, body, rib, glow) {
    if (glow) {
      var g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.1);
      g.addColorStop(0, "rgba(255, 196, 96, 0.55)");
      g.addColorStop(1, "rgba(255, 196, 96, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 3.1, 0, TAU);
      ctx.fill();
    }
    ellipse(ctx, x, y, r, r * 0.86, body);
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.6;
    [-0.62, -0.3, 0, 0.3, 0.62].forEach(function (f) {
      ctx.beginPath();
      ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) * 1.35), r * 0.86, 0, 0, TAU);
      ctx.stroke();
    });
    roundRect(ctx, x - r * 0.42, y - r * 0.98, r * 0.84, r * 0.22, 3, "#6b3410");
    roundRect(ctx, x - r * 0.42, y + r * 0.78, r * 0.84, r * 0.22, 3, "#6b3410");
    line(ctx, x, y + r, x, y + r * 1.5, "#d94f3d", 2.4);
    circle(ctx, x, y + r * 1.58, r * 0.13, "#d94f3d");
  }

  // Simple friendly person: head, hat, body, arms. Mood flips the mouth.
  function person(ctx, x, y, s, shirt, skin, hat, happy) {
    shadow(ctx, x, y + 34 * s, 17 * s, 5 * s);
    poly(ctx, [[x - 13 * s, y + 34 * s], [x - 9 * s, y + 2 * s],
               [x + 9 * s, y + 2 * s], [x + 13 * s, y + 34 * s]], shirt);
    line(ctx, x - 9 * s, y + 8 * s, x - 19 * s, y + 22 * s, shirt, 6 * s);
    line(ctx, x + 9 * s, y + 8 * s, x + 19 * s, y + 22 * s, shirt, 6 * s);
    circle(ctx, x - 19 * s, y + 23 * s, 3.4 * s, skin);
    circle(ctx, x + 19 * s, y + 23 * s, 3.4 * s, skin);
    circle(ctx, x, y - 8 * s, 10.5 * s, skin);
    circle(ctx, x - 3.6 * s, y - 9 * s, 1.4 * s, "#26221e");
    circle(ctx, x + 3.6 * s, y - 9 * s, 1.4 * s, "#26221e");
    ctx.beginPath();
    if (happy) ctx.arc(x, y - 5 * s, 4.4 * s, 0.15 * Math.PI, 0.85 * Math.PI);
    else ctx.arc(x, y + 1.5 * s, 4.4 * s, 1.15 * Math.PI, 1.85 * Math.PI);
    ctx.strokeStyle = "#7a3b2a";
    ctx.lineWidth = 1.8 * s;
    ctx.stroke();
    ellipse(ctx, x, y - 16 * s, 15 * s, 4.6 * s, hat);
    ctx.beginPath();
    ctx.arc(x, y - 16 * s, 9.5 * s, Math.PI, TAU);
    ctx.fillStyle = hat;
    ctx.fill();
  }

  // Sitting cat with tail; stripes optional.
  function cat(ctx, x, y, s, fur, stripes) {
    shadow(ctx, x, y + 14 * s, 16 * s, 4.5 * s);
    ctx.beginPath();
    ctx.arc(x + 13 * s, y + 8 * s, 10 * s, -0.4, 2.2);
    ctx.strokeStyle = fur;
    ctx.lineWidth = 4.6 * s;
    ctx.stroke();
    ellipse(ctx, x, y + 4 * s, 13 * s, 11 * s, fur);
    circle(ctx, x - 2 * s, y - 9 * s, 8.6 * s, fur);
    poly(ctx, [[x - 9 * s, y - 14 * s], [x - 8 * s, y - 22 * s], [x - 3 * s, y - 16 * s]], fur);
    poly(ctx, [[x + 1 * s, y - 16 * s], [x + 5 * s, y - 22 * s], [x + 6 * s, y - 13 * s]], fur);
    circle(ctx, x - 5 * s, y - 9 * s, 1.3 * s, "#1d1a24");
    circle(ctx, x + 1.5 * s, y - 9 * s, 1.3 * s, "#1d1a24");
    if (stripes) {
      ctx.strokeStyle = "rgba(40, 30, 20, 0.55)";
      ctx.lineWidth = 2 * s;
      [-4, 0, 4].forEach(function (dx) {
        ctx.beginPath();
        ctx.moveTo(x + dx * s, y - 4 * s);
        ctx.lineTo(x + dx * s, y + 8 * s);
        ctx.stroke();
      });
    }
  }

  // Leafy tree with a round canopy of overlapping blobs.
  function tree(ctx, x, y, s, dark, light) {
    shadow(ctx, x, y + 4, 30 * s, 7 * s);
    poly(ctx, [[x - 5 * s, y], [x - 3 * s, y - 44 * s], [x + 3 * s, y - 44 * s], [x + 5 * s, y]], "#5a3d22");
    var blobs = [[0, -78, 34], [-26, -58, 24], [26, -58, 24], [-13, -88, 22], [15, -90, 21], [0, -56, 26]];
    blobs.forEach(function (b, i) {
      circle(ctx, x + b[0] * s, y + b[1] * s, b[2] * s, i % 2 ? light : dark);
    });
  }

  // Pine tree: stacked triangles.
  function pine(ctx, x, y, s, dark, light) {
    shadow(ctx, x, y + 3, 24 * s, 6 * s);
    poly(ctx, [[x - 4 * s, y], [x - 2.5 * s, y - 26 * s], [x + 2.5 * s, y - 26 * s], [x + 4 * s, y]], "#4c3319");
    var tiers = [[-88, 17], [-66, 26], [-42, 35]];
    tiers.forEach(function (t, i) {
      poly(ctx, [[x, y + t[0] * s], [x - t[1] * s, y + (t[0] + 34) * s],
                 [x + t[1] * s, y + (t[0] + 34) * s]], i % 2 ? light : dark);
    });
  }

  // Wooden crate with cross braces.
  function crate(ctx, x, y, w, h, tone) {
    roundRect(ctx, x, y, w, h, 3, tone);
    ctx.strokeStyle = "rgba(70, 45, 18, 0.8)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
    line(ctx, x + 3, y + 3, x + w - 3, y + h - 3, "rgba(70, 45, 18, 0.55)", 2.4);
    line(ctx, x + w - 3, y + 3, x + 3, y + h - 3, "rgba(70, 45, 18, 0.55)", 2.4);
  }

  // Barrel with metal bands.
  function barrel(ctx, x, y, w, h, tone) {
    shadow(ctx, x + w / 2, y + h, w * 0.55, 5);
    roundRect(ctx, x, y, w, h, w * 0.24, tone);
    ellipse(ctx, x + w / 2, y + 3, w * 0.46, 5, "#a9743f");
    ctx.fillStyle = "rgba(50, 42, 52, 0.85)";
    ctx.fillRect(x + 1, y + h * 0.24, w - 2, 4);
    ctx.fillRect(x + 1, y + h * 0.72, w - 2, 4);
  }

  return {
    TAU: TAU, alt: alt, seeded: seeded, circle: circle, ellipse: ellipse,
    roundRect: roundRect, line: line, poly: poly, text: text, shadow: shadow,
    lantern: lantern, person: person, cat: cat, tree: tree, pine: pine,
    crate: crate, barrel: barrel
  };
})();
