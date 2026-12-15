// paint.js — tiny vector-painting toolkit shared by every Bramblewick scene.
// All art is drawn with canvas paths at run time: no images, no fonts, no network.

export function skyGradient(ctx, stops, w = 560, h = 420) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function star(ctx, x, y, r, color, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function pineTree(ctx, x, y, s, dark, light) {
  rect(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, "#6b4632");
  poly(ctx, [[x - 30 * s, y - 14 * s], [x + 30 * s, y - 14 * s], [x, y - 62 * s]], dark);
  poly(ctx, [[x - 24 * s, y - 44 * s], [x + 24 * s, y - 44 * s], [x, y - 88 * s]], light);
  poly(ctx, [[x - 16 * s, y - 72 * s], [x + 16 * s, y - 72 * s], [x, y - 108 * s]], dark);
}

export function roundTree(ctx, x, y, s, greens) {
  rect(ctx, x - 5 * s, y - 44 * s, 10 * s, 46 * s, "#7a4b2e");
  line(ctx, x, y - 38 * s, x - 24 * s, y - 62 * s, "#7a4b2e", 6 * s);
  line(ctx, x, y - 40 * s, x + 26 * s, y - 66 * s, "#7a4b2e", 6 * s);
  circle(ctx, x, y - 86 * s, 40 * s, greens[0]);
  circle(ctx, x - 34 * s, y - 64 * s, 28 * s, greens[1]);
  circle(ctx, x + 34 * s, y - 66 * s, 30 * s, greens[1]);
  circle(ctx, x - 12 * s, y - 102 * s, 24 * s, greens[2]);
  circle(ctx, x + 18 * s, y - 98 * s, 20 * s, greens[2]);
}

export function house(ctx, x, y, w, h, wall, roof, trim = "#fff3d6") {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - h * 0.55]], roof);
  roundRect(ctx, x + w / 2 - 13, y - 46, 26, 46, 10, "#5d3a24");
  circle(ctx, x + w / 2 + 7, y - 24, 3, "#ffd76a");
  roundRect(ctx, x + 12, y - h + 22, 26, 30, 4, trim);
  roundRect(ctx, x + w - 38, y - h + 22, 26, 30, 4, trim);
  line(ctx, x + 25, y - h + 22, x + 25, y - h + 52, wall, 3);
  line(ctx, x + w - 25, y - h + 22, x + w - 25, y - h + 52, wall, 3);
}

export function lantern(ctx, x, y, r, color, glow = "rgba(255,214,110,0.35)") {
  circle(ctx, x, y, r * 2.1, glow);
  ellipse(ctx, x, y, r * 0.82, r, color);
  line(ctx, x - r * 0.8, y, x + r * 0.8, y, "rgba(90,40,20,0.35)", 2);
  rect(ctx, x - r * 0.35, y - r - 5, r * 0.7, 6, "#4a2c1a");
  line(ctx, x, y + r, x, y + r + 9, "#e8b64c", 3);
}

export function bird(ctx, x, y, s, color) {
  curve(ctx, x - 12 * s, y, x - 5 * s, y - 8 * s, x, y, color, 2.4 * s);
  curve(ctx, x, y, x + 5 * s, y - 8 * s, x + 12 * s, y, color, 2.4 * s);
}

export function flower(ctx, x, y, s, petal, center = "#ffd76a") {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 7 * s, y + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(ctx, x, y, 4.5 * s, center);
}

export function person(ctx, x, y, s, coat, skin = "#f2c49b", hat = null) {
  poly(ctx, [[x - 13 * s, y], [x + 13 * s, y], [x + 8 * s, y - 42 * s], [x - 8 * s, y - 42 * s]], coat);
  circle(ctx, x, y - 54 * s, 11 * s, skin);
  if (hat) {
    ellipse(ctx, x, y - 62 * s, 17 * s, 5 * s, hat);
    roundRect(ctx, x - 10 * s, y - 76 * s, 20 * s, 15 * s, 5 * s, hat);
  } else {
    ctx.beginPath();
    ctx.arc(x, y - 56 * s, 11 * s, Math.PI, Math.PI * 2);
    ctx.fillStyle = "#4a2e20";
    ctx.fill();
  }
  line(ctx, x - 8 * s, y - 36 * s, x - 18 * s, y - 14 * s, coat, 6 * s);
  line(ctx, x + 8 * s, y - 36 * s, x + 18 * s, y - 14 * s, coat, 6 * s);
}

export function cat(ctx, x, y, s, fur) {
  ellipse(ctx, x, y - 10 * s, 20 * s, 12 * s, fur);
  circle(ctx, x + 20 * s, y - 20 * s, 11 * s, fur);
  poly(ctx, [[x + 12 * s, y - 28 * s], [x + 17 * s, y - 40 * s], [x + 21 * s, y - 28 * s]], fur);
  poly(ctx, [[x + 22 * s, y - 29 * s], [x + 28 * s, y - 40 * s], [x + 30 * s, y - 27 * s]], fur);
  curve(ctx, x - 18 * s, y - 14 * s, x - 34 * s, y - 30 * s, x - 28 * s, y - 44 * s, fur, 6 * s);
  circle(ctx, x + 24 * s, y - 21 * s, 1.8 * s, "#26221f");
  line(ctx, x - 8 * s, y - 2 * s, x - 8 * s, y + 6 * s, fur, 5 * s);
  line(ctx, x + 10 * s, y - 2 * s, x + 10 * s, y + 6 * s, fur, 5 * s);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9) {
  curve(ctx, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2, "rgba(60,40,30,0.65)", 2);
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    poly(ctx, [[px - 9, py], [px + 9, py], [px, py + 20]], colors[i % colors.length]);
  }
}

export function seededDots(ctx, seed, count, x0, y0, x1, y1, color, rMax = 2.4) {
  let s = seed >>> 0;
  const next = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    circle(ctx, x0 + next() * (x1 - x0), y0 + next() * (y1 - y0), 0.8 + next() * rMax, color);
  }
}
