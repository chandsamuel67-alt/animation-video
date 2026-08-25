// Hospital environment drawn entirely with Canvas 2D.
document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#c9ecff";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const W = 1100;
const H = 680;
const TAU = Math.PI * 2;

function shape(fill, stroke = null, width = 5) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }
}

function oval(x, y, rx, ry, fill, stroke = null, width = 5) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  shape(fill, stroke, width);
}

function line(width = 5, color = "#263d55") {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function cloud(x, y, s) {
  ctx.fillStyle = "rgba(255,255,255,.95)";
  ctx.beginPath();
  ctx.arc(x, y, 23 * s, Math.PI, 0);
  ctx.arc(x + 28 * s, y - 16 * s, 29 * s, Math.PI, 0);
  ctx.arc(x + 61 * s, y, 23 * s, Math.PI, 0);
  ctx.lineTo(x + 84 * s, y + 19 * s);
  ctx.lineTo(x - 23 * s, y + 19 * s);
  ctx.closePath();
  ctx.fill();
}

function tree(x, y, s) {
  ctx.fillStyle = "#75482a";
  ctx.fillRect(x - 5 * s, y, 10 * s, 76 * s);
  oval(x, y - 22 * s, 30 * s, 55 * s, "#25a94e", "#147c38", 4);
  oval(x - 19 * s, y - 4 * s, 21 * s, 38 * s, "#31b85b", "#147c38", 3);
  oval(x + 18 * s, y - 2 * s, 22 * s, 40 * s, "#1d9d46", "#147c38", 3);
  ctx.beginPath();
  ctx.moveTo(x, y + 35 * s); ctx.lineTo(x, y - 53 * s);
  ctx.moveTo(x, y - 7 * s); ctx.lineTo(x - 20 * s, y - 28 * s);
  ctx.moveTo(x, y - 18 * s); ctx.lineTo(x + 19 * s, y - 39 * s);
  line(3 * s, "#147c38");
}

function windowPane(x, y, w = 42, h = 57) {
  const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
  gradient.addColorStop(0, "#dff7ff");
  gradient.addColorStop(.55, "#96d7ee");
  gradient.addColorStop(1, "#eefcff");
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "#315a78";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x + 4, y + h - 7); ctx.lineTo(x + w - 5, y + 7);
  line(2, "rgba(255,255,255,.8)");
}

function drawHospital() {
  // Sky.
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#79c9f2");
  sky.addColorStop(1, "#d8f3ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  cloud(85, 97, 1.05);
  cloud(760, 74, .88);
  cloud(985, 125, .72);

  // Distant cloud bank.
  ctx.fillStyle = "rgba(218,242,251,.8)";
  ctx.beginPath();
  ctx.moveTo(0, 320);
  for (let x = 0; x <= W; x += 90) ctx.arc(x + 45, 320, 64, Math.PI, 0);
  ctx.lineTo(W, 410); ctx.lineTo(0, 410); ctx.fill();

  // Lawn and pavement.
  ctx.fillStyle = "#78c95a"; ctx.fillRect(0, 500, W, 80);
  ctx.fillStyle = "#eadfca"; ctx.fillRect(0, 555, W, 45);

  // Side wings.
  ctx.fillStyle = "#f7f9f8";
  ctx.fillRect(105, 278, 260, 277);
  ctx.fillRect(735, 278, 260, 277);
  ctx.strokeStyle = "#98a9ae"; ctx.lineWidth = 4;
  ctx.strokeRect(105, 278, 260, 277);
  ctx.strokeRect(735, 278, 260, 277);

  // Blue roof rails.
  ctx.fillStyle = "#31559b";
  ctx.fillRect(95, 263, 280, 14);
  ctx.fillRect(725, 263, 280, 14);
  for (let x = 112; x < 365; x += 35) ctx.fillRect(x, 236, 7, 28);
  for (let x = 742; x < 995; x += 35) ctx.fillRect(x, 236, 7, 28);
  ctx.fillRect(96, 235, 278, 7);
  ctx.fillRect(726, 235, 278, 7);

  // Central tower.
  ctx.fillStyle = "#fff";
  ctx.fillRect(350, 143, 400, 412);
  ctx.strokeStyle = "#a2b0b5"; ctx.lineWidth = 4;
  ctx.strokeRect(350, 143, 400, 412);
  ctx.fillStyle = "#31559b";
  ctx.fillRect(330, 126, 440, 18);
  ctx.fillRect(330, 211, 440, 18);

  // Hospital title panel.
  ctx.fillStyle = "#fff"; ctx.fillRect(374, 148, 352, 61);
  ctx.fillStyle = "#284c70";
  ctx.font = "700 48px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HOSPITAL", 550, 179);

  // Medical emblem.
  oval(550, 293, 48, 48, "#e84e54", "#fff", 8);
  oval(550, 293, 51, 51, "transparent", "#c83b42", 4);
  ctx.fillStyle = "white";
  ctx.fillRect(538, 261, 24, 64);
  ctx.fillRect(518, 281, 64, 24);

  // Wing windows.
  for (const x of [135, 205, 275, 775, 845, 915]) {
    windowPane(x, 318);
    windowPane(x, 421);
  }

  // Entrance canopy and glass doors.
  ctx.fillStyle = "#4c86aa"; ctx.fillRect(437, 382, 226, 15);
  ctx.fillStyle = "#bce5f3"; ctx.fillRect(449, 397, 202, 24);
  ctx.strokeStyle = "#315a78"; ctx.lineWidth = 4; ctx.strokeRect(449, 397, 202, 24);
  for (let x = 459; x < 650; x += 23) { ctx.beginPath(); ctx.moveTo(x, 397); ctx.lineTo(x + 10, 421); ctx.stroke(); }

  const doorGradient = ctx.createLinearGradient(456, 425, 644, 544);
  doorGradient.addColorStop(0, "#d9f6ff"); doorGradient.addColorStop(.6, "#8acbe4"); doorGradient.addColorStop(1, "#c7edf8");
  ctx.fillStyle = doorGradient; ctx.fillRect(456, 425, 188, 119);
  ctx.strokeStyle = "#315a78"; ctx.lineWidth = 5; ctx.strokeRect(456, 425, 188, 119);
  ctx.beginPath(); ctx.moveTo(550, 425); ctx.lineTo(550, 544); ctx.moveTo(503, 425); ctx.lineTo(503, 544); ctx.moveTo(597, 425); ctx.lineTo(597, 544); line(4, "#315a78");
  ctx.beginPath(); ctx.moveTo(536, 487); ctx.lineTo(536, 505); ctx.moveTo(564, 487); ctx.lineTo(564, 505); line(5, "#315a78");

  // Trees framing the building, with every trunk rooted at ground level.
  tree(55, 487, .9); tree(122, 493, .82); tree(1035, 487, .9); tree(968, 493, .82);

  // Benches.
  for (const x of [225, 820]) {
    ctx.fillStyle = "#a95c30"; ctx.fillRect(x, 521, 85, 10); ctx.fillRect(x, 541, 85, 9);
    ctx.fillStyle = "#55351f"; ctx.fillRect(x + 8, 548, 7, 22); ctx.fillRect(x + 70, 548, 7, 22);
  }

  // Road.
  ctx.fillStyle = "#69727b"; ctx.fillRect(0, 600, W, 80);
  ctx.fillStyle = "#fff";
  for (let x = 35; x < W; x += 150) ctx.fillRect(x, 636, 88, 7);
  ctx.fillStyle = "#f8d45c"; ctx.fillRect(0, 595, W, 6);
}

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawHospital();
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const width = Math.min(innerWidth - 20, 1200);
  const height = Math.min(innerHeight - 20, width * H / W);
  const fittedWidth = height * W / H;
  canvas.style.width = `${fittedWidth}px`;
  canvas.style.height = `${height}px`;
  canvas.width = Math.round(fittedWidth * dpr);
  canvas.height = Math.round(height * dpr);
  draw();
}

addEventListener("resize", resize);
resize();
