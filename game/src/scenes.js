// scenes.js — the six hand-drawn Bramblewick pictures and their differences.
// Each painter draws the same scene twice; the right-hand copy receives a set
// of difference ids and quietly changes exactly those details.

import {
  skyGradient, rect, roundRect, circle, ellipse, ring, poly, line, curve,
  star, cloud, pineTree, roundTree, house, lantern, bird, flower, person,
  cat, bunting, seededDots,
} from "./paint.js";

export const SCENE_W = 560;
export const SCENE_H = 420;

// ---------------------------------------------------------------- Lantern Market
function paintLanternMarket(ctx, alt) {
  skyGradient(ctx, [[0, "#2c2a5e"], [0.55, "#7a4470"], [0.8, "#e8845f"], [1, "#f7b267"]]);
  circle(ctx, 478, 62, 26, "#f6ead2");                       // moon
  circle(ctx, alt.has("moon-bite") ? 466 : 492, 54, 22, "#35306b");
  seededDots(ctx, 41, 70, 0, 0, 560, 170, "rgba(255,240,200,0.8)", 1.6);
  // rooftops silhouette
  poly(ctx, [[0, 210], [70, 150], [140, 210]], "#3a2c55");
  poly(ctx, [[110, 215], [200, 140], [290, 215]], "#443363");
  poly(ctx, [[300, 212], [395, 132], [490, 212]], "#3a2c55");
  poly(ctx, [[450, 215], [520, 155], [560, 190], [560, 215]], "#443363");
  for (const [wx, wy] of [[66, 182], [196, 176], [392, 168], [512, 190], [150, 196], [330, 192]])
    roundRect(ctx, wx, wy, 13, 17, 5, "#ffd98a");
  rect(ctx, 0, 300, 560, 120, "#5b3a4a");                    // plaza
  ellipse(ctx, 280, 408, 330, 46, "#6d4657");
  seededDots(ctx, 7, 90, 0, 308, 560, 418, "rgba(255,210,160,0.18)", 2);
  // bunting + lantern strings
  bunting(ctx, -5, 96, 285, 66, 46, ["#e4572e", "#f2a541", "#2a9d8f", "#e9c46a", "#c7517c"]);
  bunting(ctx, 285, 66, 565, 100, 46, ["#2a9d8f", "#e9c46a", "#c7517c", "#e4572e", "#f2a541"]);
  lantern(ctx, 96, 128, 17, alt.has("lantern-teal") ? "#2a9d8f" : "#e4572e");
  lantern(ctx, 196, 104, 15, "#f2a541");
  lantern(ctx, 300, 96, 18, "#c7517c");
  lantern(ctx, 408, 108, 15, "#e9c46a");
  if (!alt.has("lantern-gone")) lantern(ctx, 492, 134, 16, "#2a9d8f");
  // left stall: fruit
  rect(ctx, 38, 252, 150, 62, "#7a4b2e");
  poly(ctx, [[28, 252], [198, 252], [176, 216], [50, 216]], "#c7517c");
  for (let i = 0; i < 6; i++) poly(ctx, [[50 + i * 21, 216], [64 + i * 21, 216], [58 + i * 21, 252], [44 + i * 21, 252]], i % 2 ? "#e58bb0" : "#c7517c");
  rect(ctx, 46, 262, 134, 10, "#96603c");
  const fruitColors = ["#e4572e", "#f2a541", "#a7c957", "#e4572e", "#f2a541", "#a7c957", "#e4572e", "#f2a541"];
  fruitColors.forEach((c, i) => circle(ctx, 60 + i * 16, 258, 8, alt.has("fruit-purple") && i === 3 ? "#7b5ea7" : c));
  fruitColors.forEach((c, i) => circle(ctx, 68 + i * 16, 288, 8, c));
  person(ctx, 226, 322, 1, "#2a9d8f", "#f2c49b", "#e9c46a");
  // right stall: pottery
  rect(ctx, 372, 252, 150, 62, "#7a4b2e");
  poly(ctx, [[362, 252], [532, 252], [510, 216], [384, 216]], "#2a9d8f");
  for (let i = 0; i < 6; i++) poly(ctx, [[384 + i * 21, 216], [398 + i * 21, 216], [392 + i * 21, 252], [378 + i * 21, 252]], i % 2 ? "#57c4b5" : "#2a9d8f");
  rect(ctx, 380, 262, 134, 10, "#96603c");
  const pots = alt.has("pot-extra") ? 5 : 4;
  for (let i = 0; i < pots; i++) {
    const px = 398 + i * 27;
    ellipse(ctx, px, 250, 11, 13, ["#c96f4a", "#7b5ea7", "#4a7fb5", "#c96f4a", "#a7c957"][i]);
    rect(ctx, px - 5, 232, 10, 8, "#8a5a3b");
  }
  for (let i = 0; i < 4; i++) ellipse(ctx, 404 + i * 30, 292, 12, 14, ["#4a7fb5", "#c96f4a", "#a7c957", "#7b5ea7"][i]);
  person(ctx, 338, 322, 1, alt.has("coat-red") ? "#c0392b" : "#7b5ea7");
  // centre fountain
  ellipse(ctx, 282, 356, 58, 16, "#4a7fb5");
  ellipse(ctx, 282, 350, 58, 16, "#6fa8d8");
  rect(ctx, 274, 306, 16, 44, "#8d99ae");
  ellipse(ctx, 282, 306, 30, 9, "#aab6c8");
  curve(ctx, 282, 278, 258, 296, 252, 344, "rgba(190,225,255,0.85)", 3);
  curve(ctx, 282, 278, 306, 296, 312, 344, "rgba(190,225,255,0.85)", 3);
  line(ctx, 282, 306, 282, 278, "rgba(190,225,255,0.9)", 3);
  circle(ctx, 282, 272, 6, alt.has("fountain-orb") ? "#ffd76a" : "#c7517c");
  cat(ctx, 120, 372, 0.9, alt.has("cat-black") ? "#33302e" : "#e08a3c");
  person(ctx, 470, 386, 0.92, "#e4572e");
  if (alt.has("child-balloon")) {
    line(ctx, 492, 330, 508, 288, "#f6ead2", 1.6);
    ellipse(ctx, 510, 272, 15, 18, "#e9c46a");
  }
  star(ctx, 52, 52, 7, "#ffe9a8");
  if (!alt.has("star-gone")) star(ctx, 150, 38, 6, "#ffe9a8");
}

// ---------------------------------------------------------------- Harbor at Dawn
function paintHarborDawn(ctx, alt) {
  skyGradient(ctx, [[0, "#8ec9e8"], [0.5, "#cfe8f2"], [0.72, "#fde8c8"], [1, "#f9c784"]]);
  circle(ctx, 96, 108, 34, "#ffd76a");
  circle(ctx, 96, 108, 46, "rgba(255,215,106,0.3)");
  cloud(ctx, 250, 64, 1, "rgba(255,255,255,0.92)");
  cloud(ctx, 452, 92, 0.8, "rgba(255,255,255,0.85)");
  bird(ctx, 330, 120, 1, "#46617a");
  bird(ctx, 372, 104, 0.8, "#46617a");
  if (!alt.has("bird-gone")) bird(ctx, 300, 142, 0.7, "#46617a");
  // distant headland + lighthouse
  poly(ctx, [[380, 238], [470, 176], [560, 214], [560, 238]], "#7d9b76");
  rect(ctx, 486, 104, 30, 86, "#f4f1ea");
  poly(ctx, [[486, 132], [516, 132], [516, 152], [486, 152]], alt.has("lighthouse-teal") ? "#2a9d8f" : "#d64545");
  poly(ctx, [[486, 166], [516, 166], [516, 184], [486, 184]], alt.has("lighthouse-teal") ? "#2a9d8f" : "#d64545");
  roundRect(ctx, 490, 84, 22, 22, 4, "#33475b");
  circle(ctx, 501, 95, 7, "#ffe9a8");
  poly(ctx, [[484, 84], [518, 84], [501, 66]], "#d64545");
  // sea
  rect(ctx, 0, 238, 560, 182, "#3d7ea6");
  skyGradient(ctx, [[0, "rgba(255,255,255,0)"], [1, "rgba(20,60,90,0.35)"]], 560, 182);
  ctx.save(); ctx.translate(0, 238);
  for (let i = 0; i < 26; i++) {
    const wy = 14 + (i % 6) * 28, wx = (i * 83) % 540;
    curve(ctx, wx, wy, wx + 16, wy - 6, wx + 32, wy, "rgba(255,255,255,0.35)", 2.4);
  }
  ctx.restore();
  ellipse(ctx, 96, 268, 52, 8, "rgba(255,215,106,0.45)");
  ellipse(ctx, 96, 300, 38, 6, "rgba(255,215,106,0.35)");
  // big sailboat
  const sail = alt.has("sail-striped") ? "#f2a541" : "#f7f3e8";
  poly(ctx, [[196, 300], [196, 168], [268, 300]], sail);
  poly(ctx, [[186, 300], [186, 196], [128, 300]], "#f7f3e8");
  if (alt.has("sail-striped")) {
    poly(ctx, [[196, 238], [196, 262], [232, 300], [214, 300]], "#d64545");
    poly(ctx, [[196, 196], [196, 214], [218, 254], [208, 254]], "#d64545");
  }
  line(ctx, 191, 158, 191, 306, "#6b4632", 5);
  poly(ctx, [[191, 158], [191, 176], [222, 167]], alt.has("flag-blue") ? "#4a7fb5" : "#d64545");
  poly(ctx, [[112, 306], [282, 306], [256, 338], [140, 338]], "#a34a3a");
  rect(ctx, 112, 300, 170, 9, "#7a3628");
  circle(ctx, 168, 320, 7, "#ffd98a"); circle(ctx, 202, 320, 7, "#ffd98a"); circle(ctx, 236, 320, 7, "#ffd98a");
  person(ctx, 222, 302, 0.72, "#2a9d8f", "#f2c49b", "#f4f1ea");
  // small boat right
  poly(ctx, [[392, 352], [392, 282], [442, 352]], "#f7f3e8");
  line(ctx, 390, 276, 390, 356, "#6b4632", 4);
  poly(ctx, [[356, 356], [466, 356], [444, 380], [378, 380]], alt.has("boat-green") ? "#3e7d4e" : "#4a7fb5");
  if (alt.has("buoy-extra")) { circle(ctx, 322, 372, 12, "#d64545"); rect(ctx, 310, 366, 24, 6, "#f4f1ea"); }
  circle(ctx, 64, 368, 12, "#d64545"); rect(ctx, 52, 362, 24, 6, "#f4f1ea");
  // dock foreground
  rect(ctx, 0, 392, 560, 28, "#8a5a3b");
  for (let i = 0; i < 9; i++) line(ctx, i * 70, 392, i * 70, 420, "#6f4527", 3);
  rect(ctx, 30, 356, 12, 40, "#6f4527"); rect(ctx, 500, 356, 12, 40, "#6f4527");
  const crates = alt.has("crate-extra") ? 3 : 2;
  for (let i = 0; i < crates; i++) {
    roundRect(ctx, 52 + i * 46, 356, 42, 38, 4, "#b07a45");
    line(ctx, 52 + i * 46, 356, 94 + i * 46, 394, "#8a5a3b", 3);
    line(ctx, 94 + i * 46, 356, 52 + i * 46, 394, "#8a5a3b", 3);
  }
  cat(ctx, 452, 388, 0.85, "#5b5b66");
  if (!alt.has("gull-gone")) {
    ellipse(ctx, 512, 350, 16, 10, "#f4f1ea");
    circle(ctx, 526, 342, 7, "#f4f1ea");
    poly(ctx, [[532, 342], [544, 345], [532, 348]], "#f2a541");
  }
}

// ---------------------------------------------------------------- Clockwork Garden
function paintClockworkGarden(ctx, alt) {
  skyGradient(ctx, [[0, "#bfe3d0"], [0.6, "#e8f3d8"], [1, "#fdf3d0"]]);
  circle(ctx, 70, 62, 30, "#ffd76a");
  cloud(ctx, 300, 56, 0.9, "rgba(255,255,255,0.9)");
  cloud(ctx, 478, 84, 0.7, "rgba(255,255,255,0.85)");
  // clock tower
  rect(ctx, 238, 120, 84, 196, "#cbb59a");
  rect(ctx, 238, 120, 84, 14, "#a98f6f");
  poly(ctx, [[228, 122], [332, 122], [280, 62]], alt.has("tower-roof") ? "#7b5ea7" : "#3e7d6b");
  circle(ctx, 280, 56, 7, "#e8b64c");
  circle(ctx, 280, 176, 34, "#fdf8ea");
  ring(ctx, 280, 176, 34, "#8a6d3b", 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 280 + Math.cos(a) * 27, 176 + Math.sin(a) * 27, 2.4, "#8a6d3b");
  }
  const hourA = alt.has("clock-hands") ? -0.4 : -2.2;
  line(ctx, 280, 176, 280 + Math.cos(hourA) * 18, 176 + Math.sin(hourA) * 18, "#33475b", 5);
  line(ctx, 280, 176, 280 + 8, 176 - 26, "#33475b", 4);
  circle(ctx, 280, 176, 4, "#d64545");
  roundRect(ctx, 262, 262, 36, 54, 16, "#5d3a24");
  roundRect(ctx, 252, 222, 16, 22, 7, "#ffe9a8");
  roundRect(ctx, 292, 222, 16, 22, 7, "#ffe9a8");
  // gears in the sky-garden
  const gear = (x, y, r, color, teeth) => {
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.24, color);
    }
    circle(ctx, x, y, r, color);
    circle(ctx, x, y, r * 0.42, "#e8f3d8");
    circle(ctx, x, y, r * 0.16, "#8a6d3b");
  };
  gear(120, 150, 34, "#c98a3d", 8);
  gear(168, 196, 22, alt.has("gear-teal") ? "#2a9d8f" : "#a9713a", 7);
  gear(448, 142, 30, "#b07a45", 8);
  if (!alt.has("gear-gone")) gear(404, 196, 19, "#c98a3d", 7);
  // lawn + path
  rect(ctx, 0, 316, 560, 104, "#7fb069");
  ellipse(ctx, 120, 420, 240, 60, "#8fc47c");
  ellipse(ctx, 470, 420, 220, 56, "#74a45e");
  poly(ctx, [[252, 420], [308, 420], [292, 316], [268, 316]], "#e6d3a8");
  for (let i = 0; i < 4; i++) ellipse(ctx, 280, 336 + i * 24, 16 - i, 6, "#d4bd8a");
  roundTree(ctx, 84, 330, 1.05, ["#4e8d4e", "#65a85f", "#83c47a"]);
  roundTree(ctx, 486, 332, 0.95, ["#4e8d4e", "#65a85f", "#83c47a"]);
  const apples = alt.has("apples-many") ? 9 : 5;
  [[60, 262], [96, 246], [112, 282], [72, 296], [128, 258], [44, 284], [88, 276], [104, 300], [52, 250]]
    .slice(0, apples).forEach(([x, y]) => circle(ctx, x, y, 6, "#d64545"));
  // flower beds
  const bed = (x0, colors) => {
    ellipse(ctx, x0 + 55, 382, 62, 20, "#5d8a4e");
    for (let i = 0; i < 8; i++) flower(ctx, x0 + 8 + i * 14, 372 + (i % 3) * 9, 0.85, colors[i % colors.length]);
  };
  bed(18, ["#e58bb0", "#f2a541", "#c7517c"]);
  bed(420, alt.has("flowers-blue") ? ["#6fa8d8", "#4a7fb5", "#a8c8ec"] : ["#e58bb0", "#f2a541", "#c7517c"]);
  // watering robot
  roundRect(ctx, 356, 330, 44, 40, 10, "#8d99ae");
  circle(ctx, 370, 346, 6, "#33475b"); circle(ctx, 386, 346, 6, "#33475b");
  circle(ctx, 370, 346, 2.4, "#bfe3ff"); circle(ctx, 386, 346, 2.4, "#bfe3ff");
  line(ctx, 378, 330, 378, 314, "#8d99ae", 4);
  circle(ctx, 378, 310, 6, alt.has("robot-light") ? "#d64545" : "#ffd76a");
  curve(ctx, 400, 348, 428, 338, 438, 362, "#8d99ae", 6);
  for (let i = 0; i < 5; i++) circle(ctx, 442 + i * 3, 368 + i * 7, 2.6, "#6fa8d8");
  circle(ctx, 364, 378, 9, "#5b6675"); circle(ctx, 392, 378, 9, "#5b6675");
  // butterflies
  const butterfly = (x, y, c) => {
    ellipse(ctx, x - 9, y, 10, 6, c, -0.5); ellipse(ctx, x + 9, y, 10, 6, c, 0.5);
    ellipse(ctx, x, y + 2, 3, 8, "#33475b");
  };
  butterfly(196, 110, "#c7517c");
  if (alt.has("butterfly-extra")) butterfly(352, 96, "#f2a541");
  person(ctx, 168, 392, 0.95, "#4a7fb5", "#f2c49b", "#e8b64c");
  if (!alt.has("bench-gone")) {
    rect(ctx, 96, 356, 64, 8, "#8a5a3b"); rect(ctx, 96, 340, 64, 7, "#8a5a3b");
    rect(ctx, 102, 364, 7, 18, "#6f4527"); rect(ctx, 148, 364, 7, 18, "#6f4527");
  }
}

export const SCENES = [
  {
    id: "lantern-market", name: "Lantern Market", place: "Bramblewick Old Town",
    blurb: "Dusk stalls, a singing fountain, and one very smug cat.",
    seconds: 150, paint: paintLanternMarket,
    diffs: [
      { id: "moon-bite", x: 478, y: 60, r: 34, label: "The moon changed its bite" },
      { id: "lantern-teal", x: 96, y: 128, r: 30, label: "A lantern turned teal" },
      { id: "lantern-gone", x: 492, y: 134, r: 30, label: "A lantern went missing" },
      { id: "fruit-purple", x: 108, y: 258, r: 24, label: "One fruit turned purple" },
      { id: "pot-extra", x: 506, y: 248, r: 28, label: "An extra pot appeared" },
      { id: "coat-red", x: 338, y: 290, r: 36, label: "A coat changed colour" },
      { id: "fountain-orb", x: 282, y: 272, r: 24, label: "The fountain orb turned gold" },
      { id: "cat-black", x: 120, y: 356, r: 34, label: "The cat changed its coat" },
      { id: "child-balloon", x: 505, y: 286, r: 34, label: "A balloon floated in" },
      { id: "star-gone", x: 150, y: 38, r: 22, label: "A star went out" },
    ],
  },
  {
    id: "harbor-dawn", name: "Harbor at Dawn", place: "Saltmarsh Quay",
    blurb: "First light, two boats, and a lighthouse with opinions.",
    seconds: 150, paint: paintHarborDawn,
    diffs: [
      { id: "bird-gone", x: 300, y: 142, r: 26, label: "A gull flew away" },
      { id: "lighthouse-teal", x: 501, y: 150, r: 34, label: "The lighthouse stripes changed" },
      { id: "sail-striped", x: 222, y: 240, r: 44, label: "The big sail gained stripes" },
      { id: "flag-blue", x: 206, y: 167, r: 26, label: "The pennant turned blue" },
      { id: "boat-green", x: 411, y: 366, r: 38, label: "The small boat turned green" },
      { id: "buoy-extra", x: 322, y: 372, r: 26, label: "An extra buoy bobbed up" },
      { id: "crate-extra", x: 165, y: 375, r: 32, label: "A third crate appeared" },
      { id: "gull-gone", x: 516, y: 346, r: 30, label: "The dock gull vanished" },
    ],
  },
  {
    id: "clockwork-garden", name: "Clockwork Garden", place: "The Ticktock Lawns",
    blurb: "Gears bloom here. Mind the watering robot.",
    seconds: 165, paint: paintClockworkGarden,
    diffs: [
      { id: "tower-roof", x: 280, y: 92, r: 40, label: "The tower roof turned violet" },
      { id: "clock-hands", x: 280, y: 176, r: 38, label: "The clock tells a new time" },
      { id: "gear-teal", x: 168, y: 196, r: 32, label: "A gear turned teal" },
      { id: "gear-gone", x: 404, y: 196, r: 30, label: "A small gear is missing" },
      { id: "apples-many", x: 88, y: 274, r: 46, label: "More apples ripened" },
      { id: "flowers-blue", x: 475, y: 380, r: 44, label: "A flower bed turned blue" },
      { id: "robot-light", x: 378, y: 310, r: 24, label: "The robot's lamp turned red" },
      { id: "butterfly-extra", x: 352, y: 96, r: 28, label: "Another butterfly arrived" },
      { id: "bench-gone", x: 128, y: 356, r: 40, label: "The bench disappeared" },
    ],
  },
];
