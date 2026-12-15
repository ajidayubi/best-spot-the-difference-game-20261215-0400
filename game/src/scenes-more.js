// scenes-more.js — three more Bramblewick pictures: snowy lane, desert camp,
// and the moonlit observatory. Same contract as scenes.js: the right-hand
// copy receives a set of difference ids and changes exactly those details.

import {
  skyGradient, rect, roundRect, circle, ellipse, ring, poly, line, curve,
  star, cloud, pineTree, roundTree, house, lantern, bird, flower, person,
  cat, bunting, seededDots,
} from "./paint.js";

// ---------------------------------------------------------------- Snowy Bakery Lane
function paintSnowyBakery(ctx, alt) {
  skyGradient(ctx, [[0, "#a8c8e8"], [0.6, "#dcecf7"], [1, "#fdf6ec"]]);
  circle(ctx, 496, 58, 26, "#fff3c8");
  cloud(ctx, 140, 60, 0.9, "rgba(255,255,255,0.95)");
  cloud(ctx, 360, 44, 0.7, "rgba(255,255,255,0.9)");
  // bakery (centre)
  rect(ctx, 196, 196, 168, 140, "#f2ddc4");
  poly(ctx, [[182, 198], [378, 198], [280, 118]], alt.has("bakery-roof") ? "#7d9b76" : "#b5543c");
  poly(ctx, [[182, 198], [378, 198], [352, 176], [208, 176]], "rgba(255,255,255,0.85)");
  rect(ctx, 322, 128, 22, 44, "#a34a3a");
  ellipse(ctx, 338, 112, 14, 9, "rgba(255,255,255,0.8)");
  ellipse(ctx, 352, 92, 18, 11, "rgba(255,255,255,0.65)");
  if (!alt.has("smoke-gone")) ellipse(ctx, 372, 70, 22, 13, "rgba(255,255,255,0.5)");
  roundRect(ctx, 232, 210, 96, 34, 8, "#8a5a3b");
  ctx.fillStyle = "#ffe9a8";
  ctx.font = "bold 21px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(alt.has("sign-cakes") ? "CAKES" : "BREAD", 280, 234);
  roundRect(ctx, 214, 262, 52, 44, 6, "#ffe9a8");
  roundRect(ctx, 294, 262, 52, 44, 6, "#ffe9a8");
  line(ctx, 240, 262, 240, 306, "#c9a876", 4);
  line(ctx, 320, 262, 320, 306, "#c9a876", 4);
  // loaves in the window
  ellipse(ctx, 228, 296, 12, 8, "#d99a4e"); ellipse(ctx, 252, 296, 12, 8, "#c9853d");
  ellipse(ctx, 308, 296, 12, 8, "#d99a4e");
  if (!alt.has("loaf-gone")) ellipse(ctx, 332, 296, 12, 8, "#c9853d");
  roundRect(ctx, 264, 282, 32, 54, 12, "#7a4b2e");
  circle(ctx, 289, 310, 3, "#ffd76a");
  // side houses
  house(ctx, 36, 336, 104, 104, "#d9e6f2", "#5b7fa6");
  house(ctx, 420, 336, 104, 104, "#f2d7d7", "#a65b5b");
  poly(ctx, [[26, 232], [150, 232], [88, 190]], "rgba(255,255,255,0.8)");
  poly(ctx, [[410, 232], [534, 232], [472, 190]], "rgba(255,255,255,0.8)");
  // snowy ground + path
  rect(ctx, 0, 336, 560, 84, "#f4f9fd");
  ellipse(ctx, 90, 420, 220, 44, "#e6f0f8");
  ellipse(ctx, 490, 420, 220, 44, "#e6f0f8");
  poly(ctx, [[252, 420], [308, 420], [292, 336], [268, 336]], "#dbe9f4");
  pineTree(ctx, 168, 356, 0.85, "#3e6b4f", "#4e8563");
  pineTree(ctx, 396, 356, 0.85, "#3e6b4f", "#4e8563");
  const baubles = alt.has("baubles-many") ? 8 : 4;
  [[168, 286], [152, 308], [184, 312], [166, 330], [140, 330], [196, 292], [158, 272], [180, 344]]
    .slice(0, baubles).forEach(([x, y], i) => circle(ctx, x, y, 5, ["#d64545", "#ffd76a", "#4a7fb5", "#c7517c"][i % 4]));
  // snowman
  circle(ctx, 96, 384, 26, "#ffffff");
  circle(ctx, 96, 340, 19, "#ffffff");
  circle(ctx, 90, 336, 2.6, "#26221f"); circle(ctx, 102, 336, 2.6, "#26221f");
  poly(ctx, [[96, 342], [116, 346], [96, 349]], "#e8843c");
  rect(ctx, 78, 352, 36, 9, alt.has("scarf-teal") ? "#2a9d8f" : "#d64545");
  rect(ctx, 104, 358, 10, 26, alt.has("scarf-teal") ? "#2a9d8f" : "#d64545");
  line(ctx, 74, 372, 48, 350, "#7a4b2e", 4);
  line(ctx, 118, 372, 144, 352, "#7a4b2e", 4);
  circle(ctx, 96, 378, 3, "#26221f"); circle(ctx, 96, 392, 3, "#26221f");
  // sled + child
  person(ctx, 452, 392, 0.9, alt.has("coat-green") ? "#3e7d4e" : "#c7517c", "#f2c49b", "#f4f1ea");
  if (!alt.has("sled-gone")) {
    roundRect(ctx, 478, 388, 56, 9, 4, "#b5543c");
    curve(ctx, 478, 402, 506, 410, 536, 402, "#8d99ae", 4);
    line(ctx, 486, 397, 486, 404, "#8a5a3b", 4);
    line(ctx, 524, 397, 524, 404, "#8a5a3b", 4);
  }
  // lamp posts
  for (const lx of [196, 368]) {
    line(ctx, lx, 396, lx, 316, "#33475b", 5);
    lantern(ctx, lx, 306, 12, "#ffd98a");
  }
  if (alt.has("cat-window")) cat(ctx, 240, 300, 0.55, "#33302e");
  seededDots(ctx, 99, 130, 0, 0, 560, 420, "rgba(255,255,255,0.85)", 2.2);
}

// ---------------------------------------------------------------- Desert Caravan Camp
function paintDesertCamp(ctx, alt) {
  skyGradient(ctx, [[0, "#f7d08a"], [0.55, "#f9e3b0"], [1, "#fdeecb"]]);
  circle(ctx, 84, 76, 36, "#ffb84d");
  circle(ctx, 84, 76, 52, "rgba(255,184,77,0.3)");
  bird(ctx, 300, 70, 1, "#8a6d3b");
  bird(ctx, 348, 92, 0.8, "#8a6d3b");
  if (alt.has("bird-extra")) bird(ctx, 256, 96, 0.7, "#8a6d3b");
  // dunes
  ellipse(ctx, 60, 330, 300, 110, "#eec27f");
  ellipse(ctx, 520, 320, 300, 120, "#e6b96e");
  ellipse(ctx, 280, 440, 420, 110, "#f2cf94");
  curve(ctx, 20, 300, 160, 262, 300, 302, "rgba(190,140,70,0.5)", 3);
  curve(ctx, 300, 292, 430, 256, 548, 296, "rgba(190,140,70,0.5)", 3);
  // big tent
  poly(ctx, [[150, 348], [300, 348], [225, 208]], "#c7514c");
  poly(ctx, [[225, 208], [300, 348], [252, 348]], "#a83e3a");
  poly(ctx, [[196, 348], [254, 348], [225, 268]], "#5d2e2a");
  line(ctx, 225, 208, 225, 182, "#7a4b2e", 4);
  poly(ctx, [[225, 182], [225, 202], [256, 192]], alt.has("tent-flag") ? "#2a9d8f" : "#f2a541");
  for (let i = 0; i < 5; i++) star(ctx, 172 + i * 27, 330 - Math.abs(i - 2) * 14, 6, "#ffe9a8");
  // small tent
  poly(ctx, [[392, 356], [502, 356], [447, 258]], alt.has("small-tent") ? "#4a7fb5" : "#e08a3c");
  poly(ctx, [[424, 356], [470, 356], [447, 300]], "#6b3a24");
  // palm
  curve(ctx, 92, 360, 84, 280, 104, 214, "#8a5a3b", 11);
  const fronds = alt.has("palm-fronds") ? 7 : 5;
  for (let i = 0; i < fronds; i++) {
    const a = -2.6 + i * (2.2 / Math.max(1, fronds - 1));
    curve(ctx, 104, 214, 104 + Math.cos(a) * 46, 214 + Math.sin(a) * 34 - 16,
      104 + Math.cos(a) * 78, 214 + Math.sin(a) * 52 + 22, "#4e8d4e", 6);
  }
  circle(ctx, 96, 222, 7, "#8a5a3b"); circle(ctx, 112, 224, 7, "#8a5a3b");
  // camel
  const camel = (x, y, s, blanket) => {
    ellipse(ctx, x, y - 44 * s, 46 * s, 24 * s, "#d9a05b");
    ellipse(ctx, x - 12 * s, y - 66 * s, 20 * s, 15 * s, "#d9a05b");
    ellipse(ctx, x + 16 * s, y - 64 * s, 17 * s, 13 * s, "#c98f4a");
    roundRect(ctx, x - 26 * s, y - 74 * s, 44 * s, 26 * s, 8 * s, blanket);
    curve(ctx, x + 40 * s, y - 56 * s, x + 58 * s, y - 84 * s, x + 62 * s, y - 104 * s, "#d9a05b", 13 * s);
    ellipse(ctx, x + 70 * s, y - 106 * s, 15 * s, 10 * s, "#d9a05b");
    circle(ctx, x + 66 * s, y - 108 * s, 2.4 * s, "#26221f");
    for (const lx of [-32, -14, 22, 38]) line(ctx, x + lx * s, y - 26 * s, x + lx * s, y, "#c98f4a", 8 * s);
    curve(ctx, x - 46 * s, y - 52 * s, x - 58 * s, y - 34 * s, x - 54 * s, y - 16 * s, "#c98f4a", 5 * s);
  };
  camel(330, 398, 0.82, alt.has("blanket-purple") ? "#7b5ea7" : "#c7517c");
  // campfire + pots
  ellipse(ctx, 150, 394, 40, 12, "#b07a45");
  for (let i = 0; i < 7; i++) circle(ctx, 118 + i * 11, 396 + (i % 2) * 5, 6, "#8d8578");
  poly(ctx, [[136, 392], [150, 356], [164, 392]], "#e8843c");
  poly(ctx, [[142, 392], [150, 368], [158, 392]], "#ffd76a");
  if (!alt.has("kettle-gone")) {
    ellipse(ctx, 188, 388, 14, 12, "#5b6675");
    curve(ctx, 178, 380, 188, 366, 198, 380, "#5b6675", 4);
  }
  person(ctx, 108, 402, 0.9, "#4a7fb5", "#c98a5e", "#f4f1ea");
  person(ctx, 512, 404, 0.9, "#7d9b76", "#c98a5e", "#c7514c");
  // jars + rug
  poly(ctx, [[228, 414], [330, 414], [314, 392], [244, 392]], alt.has("rug-teal") ? "#2a9d8f" : "#a83e3a");
  poly(ctx, [[244, 408], [314, 408], [306, 397], [252, 397]], "#e9c46a");
  ellipse(ctx, 368, 398, 13, 17, "#c96f4a");
  ellipse(ctx, 398, 402, 11, 14, "#7b5ea7");
  if (alt.has("jar-extra")) ellipse(ctx, 426, 404, 10, 13, "#4a7fb5");
  seededDots(ctx, 55, 80, 0, 330, 560, 418, "rgba(190,140,70,0.35)", 2);
}

// ---------------------------------------------------------------- Moonlit Observatory
function paintObservatory(ctx, alt) {
  skyGradient(ctx, [[0, "#141a3a"], [0.6, "#27305e"], [1, "#3d4a7a"]]);
  seededDots(ctx, 123, 160, 0, 0, 560, 300, "rgba(255,255,255,0.9)", 1.7);
  // crescent moon + planet
  circle(ctx, 84, 72, 30, "#f6ead2");
  circle(ctx, alt.has("moon-flip") ? 68 : 100, 62, 26, "#1b2148");
  circle(ctx, 462, 66, 17, alt.has("planet-pink") ? "#e58bb0" : "#6fa8d8");
  ctx.beginPath(); ctx.ellipse(462, 66, 34, 9, -0.35, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(246,234,210,0.8)"; ctx.lineWidth = 4; ctx.stroke();
  // constellation
  const stars = [[196, 60], [238, 92], [282, 58], [318, 104], [356, 72]];
  for (let i = 0; i < stars.length - 1; i++)
    line(ctx, stars[i][0], stars[i][1], stars[i + 1][0], stars[i + 1][1], "rgba(168,200,236,0.55)", 1.6);
  stars.forEach(([x, y], i) => star(ctx, x, y, i === 2 && alt.has("constellation-star") ? 11 : 6, "#ffe9a8"));
  if (alt.has("shooting-star")) {
    line(ctx, 120, 150, 196, 196, "rgba(255,240,200,0.9)", 3);
    star(ctx, 204, 200, 8, "#fff3c8");
  }
  // hills
  ellipse(ctx, 40, 430, 300, 120, "#232c52");
  ellipse(ctx, 540, 430, 300, 130, "#1c2447");
  rect(ctx, 0, 392, 560, 28, "#1c2447");
  pineTree(ctx, 52, 392, 1, "#16203f", "#1f2c52");
  pineTree(ctx, 512, 396, 1.1, "#16203f", "#1f2c52");
  pineTree(ctx, 452, 384, 0.75, "#16203f", "#1f2c52");
  // observatory dome
  rect(ctx, 196, 292, 168, 104, "#8d99ae");
  rect(ctx, 196, 292, 168, 12, "#6f7b90");
  ctx.beginPath(); ctx.arc(280, 292, 88, Math.PI, Math.PI * 2);
  ctx.fillStyle = alt.has("dome-copper") ? "#b5714a" : "#aab6c8"; ctx.fill();
  poly(ctx, [[268, 206], [292, 206], [306, 292], [282, 292]], "#33475b");
  // telescope poking out
  line(ctx, 292, 232, 356, 168, "#e8b64c", 17);
  line(ctx, 348, 176, 364, 160, "#c98a3d", 21);
  circle(ctx, 368, 156, 10, "#33475b");
  roundRect(ctx, 258, 336, 44, 60, 18, "#4a3a2c");
  circle(ctx, 293, 368, 3.4, "#ffd76a");
  roundRect(ctx, 216, 322, 26, 32, 12, "#ffe9a8");
  roundRect(ctx, 318, 322, 26, 32, 12, alt.has("window-dark") ? "#33475b" : "#ffe9a8");
  // side cottage
  house(ctx, 64, 396, 92, 78, "#5b6b8c", "#33475b", "#ffe9a8");
  // astronomer + tripod telescope
  person(ctx, 428, 404, 0.95, "#7b5ea7", "#f2c49b", "#33475b");
  line(ctx, 462, 356, 496, 322, "#e8b64c", 10);
  line(ctx, 470, 362, 456, 402, "#8a6d3b", 4);
  line(ctx, 470, 362, 486, 402, "#8a6d3b", 4);
  // lanterns along the path
  poly(ctx, [[252, 420], [308, 420], [292, 396], [268, 396]], "#2c3763");
  lantern(ctx, 238, 398, 10, "#ffd98a");
  lantern(ctx, 322, 398, 10, "#ffd98a");
  if (!alt.has("lantern-gone")) lantern(ctx, 180, 406, 9, "#ffd98a");
  // owl on a branch
  line(ctx, 96, 300, 150, 288, "#3a2c20", 6);
  if (!alt.has("owl-gone")) {
    ellipse(ctx, 128, 272, 15, 19, "#8a6d4b");
    circle(ctx, 122, 262, 6, "#f6ead2"); circle(ctx, 134, 262, 6, "#f6ead2");
    circle(ctx, 122, 262, 2.6, "#26221f"); circle(ctx, 134, 262, 2.6, "#26221f");
    poly(ctx, [[125, 268], [131, 268], [128, 273]], "#e8843c");
  }
  cat(ctx, 368, 404, 0.8, "#e8e2d4");
  if (alt.has("fireflies")) seededDots(ctx, 777, 26, 20, 300, 540, 410, "rgba(255,233,138,0.95)", 2.6);
}

export const MORE_SCENES = [
  {
    id: "snowy-bakery", name: "Snowy Bakery Lane", place: "Frosting Row",
    blurb: "Warm windows, cold toes, and a snowman on guard duty.",
    seconds: 165, paint: paintSnowyBakery,
    diffs: [
      { id: "bakery-roof", x: 280, y: 158, r: 48, label: "The bakery roof turned green" },
      { id: "smoke-gone", x: 372, y: 70, r: 30, label: "A puff of chimney smoke drifted off" },
      { id: "sign-cakes", x: 280, y: 227, r: 40, label: "The sign now says CAKES" },
      { id: "loaf-gone", x: 332, y: 296, r: 24, label: "A loaf left the window" },
      { id: "baubles-many", x: 168, y: 308, r: 42, label: "More baubles on the pine" },
      { id: "scarf-teal", x: 96, y: 360, r: 34, label: "The snowman's scarf turned teal" },
      { id: "coat-green", x: 452, y: 356, r: 36, label: "A coat changed colour" },
      { id: "sled-gone", x: 506, y: 396, r: 36, label: "The sled slid away" },
      { id: "cat-window", x: 240, y: 292, r: 30, label: "A cat appeared in the window" },
    ],
  },
  {
    id: "desert-camp", name: "Desert Caravan Camp", place: "The Amber Dunes",
    blurb: "Tents, a patient camel, and tea on the fire.",
    seconds: 180, paint: paintDesertCamp,
    diffs: [
      { id: "bird-extra", x: 256, y: 96, r: 26, label: "Another bird joined the sky" },
      { id: "tent-flag", x: 240, y: 192, r: 28, label: "The tent flag turned teal" },
      { id: "small-tent", x: 447, y: 312, r: 46, label: "The small tent turned blue" },
      { id: "palm-fronds", x: 104, y: 200, r: 52, label: "The palm grew more fronds" },
      { id: "blanket-purple", x: 326, y: 340, r: 40, label: "The camel blanket turned purple" },
      { id: "kettle-gone", x: 188, y: 382, r: 28, label: "The kettle vanished" },
      { id: "rug-teal", x: 279, y: 403, r: 40, label: "The rug turned teal" },
      { id: "jar-extra", x: 426, y: 400, r: 26, label: "An extra jar appeared" },
    ],
  },
  {
    id: "observatory", name: "Moonlit Observatory", place: "Starfall Hill",
    blurb: "One dome, one owl, and a sky full of small print.",
    seconds: 180, paint: paintObservatory,
    diffs: [
      { id: "moon-flip", x: 84, y: 70, r: 38, label: "The crescent moon flipped" },
      { id: "planet-pink", x: 462, y: 66, r: 38, label: "The ringed planet turned pink" },
      { id: "constellation-star", x: 282, y: 58, r: 26, label: "One constellation star grew" },
      { id: "shooting-star", x: 160, y: 176, r: 44, label: "A shooting star streaked by" },
      { id: "dome-copper", x: 280, y: 248, r: 58, label: "The dome turned copper" },
      { id: "window-dark", x: 331, y: 338, r: 28, label: "A window went dark" },
      { id: "lantern-gone", x: 180, y: 406, r: 26, label: "A path lantern went out" },
      { id: "owl-gone", x: 128, y: 272, r: 32, label: "The owl flew off" },
      { id: "fireflies", x: 300, y: 356, r: 60, label: "Fireflies came out to play" },
    ],
  },
];
