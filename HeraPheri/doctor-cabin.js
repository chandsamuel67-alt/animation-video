// Doctor's cabin drawn entirely with Canvas 2D paths.
document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#d9e2e2";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const W = 1100;
const H = 680;
const TAU = Math.PI * 2;
const INK = "#30464b";

function shape(fill, stroke = null, width = 5) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }
}

function line(width = 5, color = INK) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function oval(x, y, rx, ry, fill, stroke = null, width = 5) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  shape(fill, stroke, width);
}

function shelf(x, y, w, h) {
  ctx.fillStyle = "#e9f2f1";
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = "#8ca2a4"; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
}

function rollingChair(x, y, facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.beginPath(); ctx.roundRect(-44, -105, 88, 92, 24); shape("#81502d", "#56351f", 6);
  ctx.beginPath(); ctx.roundRect(-50, -23, 100, 30, 14); shape("#8e5a34", "#56351f", 6);
  ctx.fillStyle = "#56676b"; ctx.fillRect(-6, 6, 12, 55);
  ctx.beginPath(); ctx.moveTo(0, 58); ctx.lineTo(-48, 78); ctx.moveTo(0, 58); ctx.lineTo(48, 78); ctx.moveTo(0, 58); ctx.lineTo(0, 84); line(7, "#56676b");
  oval(-49, 80, 7, 7, "#34474c"); oval(49, 80, 7, 7, "#34474c"); oval(0, 86, 7, 7, "#34474c");
  ctx.restore();
}

function drawCabin() {
  // Wall and floor.
  const wall = ctx.createLinearGradient(0, 0, 0, 500);
  wall.addColorStop(0, "#ddd8cf"); wall.addColorStop(1, "#c9c8bf");
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, 505);
  ctx.fillStyle = "#70a1a4"; ctx.fillRect(0, 505, W, 175);
  ctx.fillStyle = "#f5f1e8"; ctx.fillRect(0, 498, W, 12);

  // Ceiling lights.
  for (const x of [180, 650]) {
    ctx.fillStyle = "#fff9dd"; ctx.fillRect(x, 25, 280, 12);
    ctx.fillStyle = "#9a6b43"; ctx.fillRect(x, 20, 280, 6);
    ctx.shadowColor = "rgba(255,247,195,.65)"; ctx.shadowBlur = 18; ctx.fillRect(x + 10, 27, 260, 5); ctx.shadowBlur = 0;
  }

  // Medicine cabinet.
  shelf(35, 100, 225, 235);
  ctx.strokeStyle = "#9db1b2"; ctx.lineWidth = 4;
  ctx.strokeRect(49, 115, 92, 198); ctx.strokeRect(151, 115, 95, 198);
  for (let y = 150; y <= 280; y += 43) { ctx.beginPath(); ctx.moveTo(49, y); ctx.lineTo(246, y); ctx.stroke(); }
  const medicineColors = ["#f1b74b", "#e45c5c", "#74bdd0", "#f5e491", "#9bcf82"];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      ctx.fillStyle = medicineColors[(row + col) % medicineColors.length];
      ctx.fillRect(57 + col * 22, 124 + row * 43, 14, 25);
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(59 + col * 22, 128 + row * 43, 10, 5);
    }
  }

  // File and book cabinet.
  shelf(825, 113, 230, 200);
  ctx.fillStyle = "#fff"; ctx.fillRect(842, 130, 195, 70);
  const fileColors = ["#dc554c", "#2788a1", "#6d7a7b", "#343d43", "#e4a33b"];
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = fileColors[i % fileColors.length];
    ctx.fillRect(844 + i * 21, 135, 17, 60);
    ctx.fillStyle = "#fff"; ctx.fillRect(847 + i * 21, 143, 11, 6);
  }
  ctx.fillStyle = "#2d8799"; ctx.fillRect(841, 214, 93, 80);
  ctx.fillStyle = "#b7524b"; ctx.fillRect(941, 214, 96, 80);
  ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 2;
  for (let y = 221; y < 294; y += 10) { ctx.beginPath(); ctx.moveTo(841, y); ctx.lineTo(1037, y); ctx.stroke(); }

  // Anatomy poster.
  ctx.fillStyle = "#faf9f2"; ctx.fillRect(326, 142, 210, 164);
  ctx.strokeStyle = "#a57a52"; ctx.lineWidth = 6; ctx.strokeRect(326, 142, 210, 164);
  oval(431, 180, 10, 12, "#c5c9c5");
  ctx.beginPath(); ctx.moveTo(431, 193); ctx.lineTo(431, 261); ctx.moveTo(431, 212); ctx.lineTo(396, 235); ctx.moveTo(431, 212); ctx.lineTo(468, 235); ctx.moveTo(431, 261); ctx.lineTo(410, 289); ctx.moveTo(431, 261); ctx.lineTo(452, 289); line(4, "#b9bfbb");
  for (const [x, y, w] of [[344,174,48],[469,174,48],[343,221,54],[468,221,52],[344,268,50],[468,268,52]]) { ctx.fillStyle = "#d8d2c5"; ctx.fillRect(x, y, w, 12); }

  // Certificates.
  for (const [x, y] of [[595,190],[684,159]]) {
    ctx.fillStyle = "#f7f1df"; ctx.fillRect(x, y, 57, 84);
    ctx.strokeStyle = "#8d5e33"; ctx.lineWidth = 6; ctx.strokeRect(x, y, 57, 84);
    ctx.fillStyle = "#c5b793"; ctx.fillRect(x + 11, y + 15, 35, 5); ctx.fillRect(x + 11, y + 27, 35, 4); ctx.fillRect(x + 15, y + 38, 27, 4);
    oval(x + 29, y + 62, 8, 8, "#8dc2cf");
  }

  // Drawer cabinet with first-aid box.
  ctx.fillStyle = "#f6f7f6"; ctx.fillRect(28, 394, 225, 190);
  ctx.strokeStyle = "#adb8b9"; ctx.lineWidth = 5; ctx.strokeRect(28, 394, 225, 190);
  for (let y = 423; y < 575; y += 38) { ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(253, y); ctx.stroke(); ctx.fillStyle = "#a27b65"; ctx.fillRect(119, y + 8, 42, 5); }
  ctx.fillStyle = "#fff"; ctx.fillRect(88, 352, 105, 42); ctx.strokeStyle = "#aeb8b9"; ctx.strokeRect(88, 352, 105, 42);
  ctx.fillStyle = "#e34f54"; ctx.fillRect(132, 360, 17, 27); ctx.fillRect(126, 366, 29, 15);

  // Examination bed.
  ctx.fillStyle = "#9c663e"; ctx.fillRect(700, 466, 370, 14);
  ctx.beginPath(); ctx.roundRect(700, 431, 270, 39, 15); shape("#1687a4", "#315e67", 5);
  ctx.beginPath(); ctx.moveTo(966, 431); ctx.lineTo(1064, 375); ctx.lineTo(1081, 389); ctx.lineTo(980, 462); ctx.closePath(); shape("#1687a4", "#315e67", 5);
  ctx.fillStyle = "#e8eceb"; ctx.fillRect(724, 480, 10, 116); ctx.fillRect(1041, 480, 10, 116);
  ctx.strokeStyle = "#9ea8a8"; ctx.lineWidth = 4; ctx.strokeRect(932, 550, 95, 48);

  // Patient chair beside bed.
  rollingChair(754, 526, 1);

  // Doctor chair behind desk.
  rollingChair(467, 508, 1);

  // Consultation desk.
  ctx.fillStyle = "#653d1d"; ctx.fillRect(224, 455, 420, 19);
  ctx.fillStyle = "#70451f"; ctx.fillRect(236, 474, 145, 196); ctx.fillRect(609, 474, 20, 196);
  ctx.fillStyle = "#80512a"; ctx.fillRect(381, 474, 228, 20);

  // Computer monitor.
  ctx.beginPath(); ctx.roundRect(426, 355, 132, 92, 12); shape("#3d474b", "#283338", 7);
  const screen = ctx.createLinearGradient(434, 363, 550, 435); screen.addColorStop(0, "#53636a"); screen.addColorStop(1, "#26343a");
  ctx.fillStyle = screen; ctx.fillRect(438, 368, 108, 64);
  ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.beginPath(); ctx.moveTo(439,368); ctx.lineTo(505,368); ctx.lineTo(461,432); ctx.lineTo(439,432); ctx.fill();
  ctx.fillStyle = "#414e52"; ctx.fillRect(485, 447, 13, 14); ctx.fillRect(460, 459, 62, 7);

  // Desk lamp.
  ctx.beginPath(); ctx.moveTo(349, 449); ctx.lineTo(335, 388); ctx.lineTo(374, 352); line(6, "#777d7b");
  oval(334, 387, 7, 7, "#b8b8ad", "#777d7b", 3);
  ctx.beginPath(); ctx.moveTo(368, 349); ctx.quadraticCurveTo(393, 336, 404, 359); ctx.lineTo(383, 373); ctx.closePath(); shape("#f3f0df", "#aaa897", 4);

  // Books and desk accessories.
  ctx.fillStyle = "#316f9f"; ctx.fillRect(229, 438, 77, 8);
  ctx.fillStyle = "#d9594c"; ctx.fillRect(236, 428, 70, 9);
  ctx.fillStyle = "#f2f2e8"; ctx.fillRect(244, 417, 62, 10);
  ctx.fillStyle = "#42575a"; ctx.fillRect(565, 424, 24, 31);
  ctx.fillStyle = "#f4d45f"; ctx.fillRect(569, 410, 4, 17); ctx.fillStyle = "#e45c54"; ctx.fillRect(578, 407, 4, 20);

  // Small plant.
  ctx.fillStyle = "#9a5b32"; ctx.beginPath(); ctx.moveTo(573, 447); ctx.lineTo(601, 447); ctx.lineTo(596, 470); ctx.lineTo(578, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2f9b4d";
  oval(585, 426, 8, 17, "#38a955"); oval(596, 432, 8, 15, "#29984a"); oval(576, 435, 7, 14, "#4bb762");
  oval(587, 414, 7, 7, "#ef5e52");

  // Waste bin.
  ctx.fillStyle = "#3b4c50"; ctx.beginPath(); ctx.moveTo(662, 524); ctx.lineTo(688, 524); ctx.lineTo(684, 566); ctx.lineTo(666, 566); ctx.closePath(); ctx.fill();
}

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawCabin();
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
