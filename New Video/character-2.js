// This character is constructed entirely with Canvas 2D paths.
document.body.style.cssText = `
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #f4f7fb;
`;

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const DESIGN_WIDTH = 620;
const DESIGN_HEIGHT = 680;
const INK = "#050505";
const SKIN = "#f7efd3";
const SHIRT = "#f2af24";
const TAU = Math.PI * 2;

function fillAndStroke(fill, width = 9, stroke = INK) {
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

function ellipse(x, y, rx, ry, fill, stroke = null, width = 8) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  fillAndStroke(fill, width, stroke);
}

function stroke(width = 9) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const height = Math.min(window.innerHeight - 24, 720);
  const width = height * (DESIGN_WIDTH / DESIGN_HEIGHT);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  draw();
}

function draw() {
  const scale = Math.min(canvas.width / DESIGN_WIDTH, canvas.height / DESIGN_HEIGHT);
  const ox = (canvas.width - DESIGN_WIDTH * scale) / 2;
  const oy = (canvas.height - DESIGN_HEIGHT * scale) / 2;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);

  // Soft red ground shadow.
  ellipse(320, 636, 176, 15, "#d8171d");

  // Thin legs and rounded feet.
  ctx.beginPath();
  ctx.moveTo(248, 523);
  ctx.lineTo(246, 626);
  ctx.quadraticCurveTo(245, 633, 254, 633);
  ctx.lineTo(286, 633);
  stroke(12);

  ctx.beginPath();
  ctx.moveTo(373, 523);
  ctx.lineTo(374, 626);
  ctx.quadraticCurveTo(374, 633, 382, 633);
  ctx.lineTo(412, 633);
  stroke(12);

  // Shirt/body silhouette.
  ctx.beginPath();
  ctx.moveTo(126, 280);
  ctx.bezierCurveTo(163, 263, 461, 262, 489, 286);
  ctx.bezierCurveTo(500, 344, 509, 436, 480, 485);
  ctx.bezierCurveTo(454, 527, 373, 535, 307, 534);
  ctx.bezierCurveTo(231, 535, 163, 523, 142, 490);
  ctx.bezierCurveTo(118, 451, 115, 343, 126, 280);
  ctx.closePath();
  fillAndStroke(SHIRT, 11);

  // Left arm, ending in a small mitten hand.
  ctx.beginPath();
  ctx.moveTo(179, 359);
  ctx.bezierCurveTo(168, 407, 151, 456, 139, 479);
  ctx.bezierCurveTo(130, 496, 139, 510, 153, 505);
  ctx.bezierCurveTo(174, 496, 197, 440, 202, 378);
  stroke(11);

  ctx.beginPath();
  ctx.moveTo(142, 478);
  ctx.quadraticCurveTo(165, 483, 174, 496);
  stroke(8);

  // Right arm and hand.
  ctx.beginPath();
  ctx.moveTo(462, 371);
  ctx.bezierCurveTo(465, 414, 478, 460, 475, 487);
  ctx.bezierCurveTo(473, 504, 456, 508, 449, 495);
  ctx.bezierCurveTo(442, 482, 453, 469, 475, 471);
  stroke(11);

  // Head: oversized rounded rectangle with an organic lower cheek.
  ctx.beginPath();
  ctx.moveTo(164, 278);
  ctx.bezierCurveTo(147, 229, 147, 142, 177, 84);
  ctx.bezierCurveTo(209, 25, 274, 15, 360, 15);
  ctx.bezierCurveTo(448, 14, 507, 26, 531, 74);
  ctx.bezierCurveTo(553, 118, 553, 225, 531, 278);
  ctx.bezierCurveTo(511, 326, 470, 337, 394, 340);
  ctx.bezierCurveTo(304, 344, 229, 336, 164, 316);
  ctx.closePath();
  fillAndStroke(SKIN, 11);

  // Left ear sits in front of the head edge.
  ctx.beginPath();
  ctx.moveTo(164, 171);
  ctx.bezierCurveTo(126, 146, 88, 175, 88, 223);
  ctx.bezierCurveTo(88, 269, 119, 295, 161, 288);
  ctx.bezierCurveTo(176, 286, 187, 278, 191, 268);
  ctx.bezierCurveTo(172, 250, 166, 210, 164, 171);
  ctx.closePath();
  fillAndStroke(SKIN, 12);

  ctx.beginPath();
  ctx.moveTo(121, 217);
  ctx.bezierCurveTo(143, 218, 157, 229, 164, 240);
  ctx.moveTo(149, 230);
  ctx.lineTo(135, 247);
  stroke(9);

  // Three sparse hair strands.
  ctx.beginPath();
  ctx.moveTo(327, 13);
  ctx.lineTo(365, 54);
  ctx.moveTo(361, 0);
  ctx.lineTo(408, 56);
  ctx.moveTo(405, 12);
  ctx.lineTo(443, 52);
  stroke(9);

  // Tall oval eyes.
  ellipse(309, 168, 17, 41, INK);
  ellipse(474, 168, 18, 41, INK);

  // Small horizontal oval nose.
  ellipse(397, 205, 34, 17, INK);
  ellipse(397, 203, 22, 8, "#ffd676");

  // Quiet neutral mouth.
  ctx.beginPath();
  ctx.moveTo(378, 260);
  ctx.quadraticCurveTo(393, 252, 409, 256);
  stroke(9);
}

window.addEventListener("resize", resize);
resize();
