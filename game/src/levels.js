// Twin Market Mysteries — the three scenes and their ten hidden changes.
// Coordinates are in panel space (600 x 470); r is the generous click radius.

"use strict";

var LEVELS = [
  {
    id: "market",
    name: "Night Market",
    sub: "Lanterns, noodles and one very smug cat",
    parSeconds: 150,
    draw: drawMarketScene,
    differences: [
      { id: "moon",    x: 508, y: 56,  r: 42, label: "The crescent moon filled itself in" },
      { id: "flag",    x: 153, y: 122, r: 38, label: "One bunting flag turned green" },
      { id: "lantern", x: 326, y: 190, r: 38, label: "A red lantern glows teal now" },
      { id: "sign",    x: 128, y: 261, r: 48, label: "Noodles quietly went up in price" },
      { id: "awning",  x: 478, y: 192, r: 50, label: "Stripes on the awning became dots" },
      { id: "bell",    x: 560, y: 252, r: 38, label: "The little brass bell is gone" },
      { id: "hat",     x: 300, y: 312, r: 38, label: "The vendor swapped his yellow hat" },
      { id: "oranges", x: 75,  y: 372, r: 44, label: "The orange pyramid lost its top" },
      { id: "flowers", x: 404, y: 396, r: 42, label: "Pink flowers turned purple" },
      { id: "cat",     x: 456, y: 386, r: 40, label: "The orange cat went grey" }
    ]
  },
  {
    id: "harbor",
    name: "Harbor Dawn",
    sub: "Sails, gulls and a lighthouse in disguise",
    parSeconds: 150,
    draw: drawHarborScene,
    differences: [
      { id: "gull",       x: 118, y: 168, r: 40, label: "One seagull flew away" },
      { id: "flag",       x: 268, y: 137, r: 44, label: "The mast flag flipped with the wind" },
      { id: "emblem",     x: 226, y: 252, r: 44, label: "The sail's sun became a star" },
      { id: "lighthouse", x: 516, y: 292, r: 54, label: "Lighthouse stripes turned teal" },
      { id: "boatlamp",   x: 446, y: 332, r: 38, label: "The rowing boat's lamp went dark" },
      { id: "crates",     x: 89,  y: 352, r: 42, label: "The crate stack lost its top crate" },
      { id: "buoy",       x: 196, y: 388, r: 40, label: "The red buoy turned yellow" },
      { id: "shirt",      x: 348, y: 420, r: 42, label: "The fisherman changed his shirt" },
      { id: "sign",       x: 478, y: 373, r: 48, label: "Fish prices jumped from 3 to 9" },
      { id: "lifering",   x: 540, y: 404, r: 40, label: "The life ring turned blue" }
    ]
  },
  {
    id: "teahouse",
    name: "Mountain Teahouse",
    sub: "Mist, koi and a cat with two coats",
    parSeconds: 165,
    draw: drawTeahouseScene,
    differences: [
      { id: "snow",    x: 110, y: 122, r: 46, label: "The tall peak lost its snow cap" },
      { id: "crane",   x: 462, y: 64,  r: 46, label: "One crane glided out of frame" },
      { id: "roof",    x: 318, y: 205, r: 56, label: "The teahouse roof turned teal" },
      { id: "window",  x: 249, y: 287, r: 42, label: "The round window squared itself" },
      { id: "lantern", x: 402, y: 290, r: 40, label: "The paper lantern blushed pink" },
      { id: "sign",    x: 470, y: 332, r: 48, label: "The teahouse sign says CLOSED" },
      { id: "pine",    x: 104, y: 364, r: 46, label: "A whole pine tree vanished" },
      { id: "teapot",  x: 292, y: 406, r: 42, label: "The blue teapot turned green" },
      { id: "cat",     x: 404, y: 392, r: 40, label: "The black cat turned white" },
      { id: "stones",  x: 250, y: 442, r: 50, label: "A stepping stone sank away" }
    ]
  }
];
