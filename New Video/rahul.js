// Everything visible on the page, including the canvas, is created in JavaScript.
document.body.style.cssText = `
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  overflow: hidden;
  background: #f4f7fb;
  font-family: system-ui, sans-serif;
`;

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const controls = document.createElement("div");
controls.style.cssText = `
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  padding: 0 12px 12px;
`;
document.body.appendChild(controls);

const expressions = ["sad", "happy", "laugh", "angry", "excited"];
let expression = "happy";

for (const name of expressions) {
  const button = document.createElement("button");
  button.textContent = name[0].toUpperCase() + name.slice(1);
  button.dataset.expression = name;
  button.style.cssText = `
    border: 2px solid #111;
    border-radius: 999px;
    padding: 8px 17px;
    background: white;
    color: #111;
    font: 700 14px system-ui, sans-serif;
    cursor: pointer;
    box-shadow: 0 3px 0 #111;
    transition: transform .12s, background .12s, color .12s;
  `;
  button.addEventListener("click", () => {
    expression = name;
    updateButtons();
    draw();
  });
  controls.appendChild(button);
}

function updateButtons() {
  for (const button of controls.children) {
    const active = button.dataset.expression === expression;
    button.style.background = active ? "#197cba" : "white";
    button.style.color = active ? "white" : "#111";
    button.style.transform = active ? "translateY(2px)" : "none";
    button.setAttribute("aria-pressed", String(active));
  }
}

updateButtons();

const DESIGN_WIDTH = 620;
const DESIGN_HEIGHT = 720;
const TAU = Math.PI * 2;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Math.min(window.innerWidth - 24, window.innerHeight - 90, 720);
  canvas.style.width = `${size * (DESIGN_WIDTH / DESIGN_HEIGHT)}px`;
  canvas.style.height = `${size}px`;
  canvas.width = Math.round(size * (DESIGN_WIDTH / DESIGN_HEIGHT) * dpr);
  canvas.height = Math.round(size * dpr);
  draw();
}

function path(fill, stroke = "#090909", lineWidth = 7) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }
}

function ellipse(x, y, rx, ry, fill, stroke = "#090909", lineWidth = 7) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  path(fill, stroke, lineWidth);
}

function draw() {
  const scale = Math.min(canvas.width / DESIGN_WIDTH, canvas.height / DESIGN_HEIGHT);
  const ox = (canvas.width - DESIGN_WIDTH * scale) / 2;
  const oy = (canvas.height - DESIGN_HEIGHT * scale) / 2;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);

  // Ground shadow.
  ellipse(312, 682, 118, 22, "rgba(27, 121, 183, .9)", null);

  // Back arm.
  ctx.beginPath();
  ctx.moveTo(392, 418);
  ctx.bezierCurveTo(410, 455, 416, 505, 419, 540);
  ctx.bezierCurveTo(435, 548, 431, 574, 418, 577);
  ctx.bezierCurveTo(403, 580, 401, 562, 405, 553);
  ctx.bezierCurveTo(397, 512, 390, 470, 376, 437);
  path("#fac18e");

  // Legs.
  ctx.beginPath();
  ctx.moveTo(257, 590);
  ctx.lineTo(302, 591);
  ctx.lineTo(304, 667);
  ctx.bezierCurveTo(317, 674, 307, 684, 287, 683);
  ctx.bezierCurveTo(270, 682, 257, 677, 257, 669);
  ctx.closePath();
  path("#fac18e");

  ctx.beginPath();
  ctx.moveTo(336, 590);
  ctx.lineTo(381, 588);
  ctx.lineTo(381, 665);
  ctx.bezierCurveTo(399, 673, 389, 683, 369, 682);
  ctx.bezierCurveTo(349, 681, 337, 677, 336, 669);
  ctx.closePath();
  path("#fac18e");

  // Neck.
  ctx.beginPath();
  ctx.moveTo(284, 352);
  ctx.bezierCurveTo(288, 384, 337, 389, 348, 353);
  ctx.closePath();
  path("#fac18e");

  // Left arm.
  ctx.beginPath();
  ctx.moveTo(236, 417);
  ctx.bezierCurveTo(224, 454, 216, 501, 214, 541);
  ctx.bezierCurveTo(198, 553, 202, 576, 216, 579);
  ctx.bezierCurveTo(230, 582, 235, 568, 231, 557);
  ctx.bezierCurveTo(239, 514, 248, 473, 260, 435);
  ctx.closePath();
  path("#fac18e");

  // Shirt.
  ctx.beginPath();
  ctx.moveTo(265, 360);
  ctx.bezierCurveTo(281, 352, 337, 352, 358, 360);
  ctx.bezierCurveTo(384, 371, 398, 397, 408, 432);
  ctx.lineTo(379, 445);
  ctx.lineTo(380, 520);
  ctx.bezierCurveTo(340, 530, 281, 529, 239, 518);
  ctx.lineTo(244, 445);
  ctx.lineTo(214, 431);
  ctx.bezierCurveTo(229, 393, 246, 370, 265, 360);
  ctx.closePath();
  path("#70bce7");

  // Shorts.
  ctx.beginPath();
  ctx.moveTo(239, 513);
  ctx.bezierCurveTo(279, 522, 339, 524, 381, 514);
  ctx.lineTo(380, 595);
  ctx.bezierCurveTo(357, 599, 335, 599, 321, 595);
  ctx.lineTo(319, 561);
  ctx.bezierCurveTo(310, 565, 300, 566, 291, 565);
  ctx.lineTo(291, 596);
  ctx.bezierCurveTo(275, 598, 257, 596, 240, 590);
  ctx.closePath();
  path("#db2d30");

  // Ear behind the head.
  ctx.beginPath();
  ctx.moveTo(228, 259);
  ctx.bezierCurveTo(198, 242, 170, 262, 171, 293);
  ctx.bezierCurveTo(173, 324, 205, 339, 234, 320);
  path("#fac18e");

  // Head and cheek.
  ctx.beginPath();
  ctx.moveTo(236, 123);
  ctx.bezierCurveTo(276, 91, 357, 93, 387, 125);
  ctx.bezierCurveTo(416, 156, 428, 218, 424, 275);
  ctx.bezierCurveTo(420, 333, 382, 363, 321, 365);
  ctx.bezierCurveTo(272, 367, 233, 348, 211, 319);
  ctx.bezierCurveTo(198, 275, 199, 207, 215, 161);
  ctx.closePath();
  path("#fac18e");

  // Ear inner curve.
  ctx.beginPath();
  ctx.moveTo(188, 286);
  ctx.bezierCurveTo(198, 272, 214, 274, 225, 289);
  ctx.strokeStyle = "#090909";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.stroke();

  // Hair silhouette.
  ctx.beginPath();
  ctx.moveTo(208, 263);
  ctx.bezierCurveTo(190, 221, 191, 158, 218, 125);
  ctx.bezierCurveTo(226, 115, 236, 108, 249, 103);
  ctx.bezierCurveTo(236, 91, 221, 89, 214, 93);
  ctx.bezierCurveTo(222, 82, 236, 85, 245, 91);
  ctx.bezierCurveTo(240, 67, 254, 55, 261, 79);
  ctx.bezierCurveTo(295, 45, 354, 19, 393, 24);
  ctx.bezierCurveTo(415, 27, 424, 37, 409, 48);
  ctx.bezierCurveTo(449, 42, 485, 48, 501, 68);
  ctx.bezierCurveTo(519, 90, 508, 108, 490, 116);
  ctx.bezierCurveTo(518, 126, 524, 147, 507, 163);
  ctx.bezierCurveTo(491, 178, 466, 171, 445, 159);
  ctx.bezierCurveTo(451, 170, 444, 177, 429, 174);
  ctx.bezierCurveTo(421, 169, 415, 163, 411, 155);
  ctx.bezierCurveTo(403, 179, 374, 187, 351, 181);
  ctx.bezierCurveTo(330, 176, 314, 164, 301, 151);
  ctx.bezierCurveTo(277, 165, 251, 168, 235, 167);
  ctx.bezierCurveTo(213, 205, 207, 236, 208, 263);
  ctx.closePath();
  path("#171717", "#050505", 8);

  drawFace(expression);
}

function faceStroke(width = 6) {
  ctx.strokeStyle = "#090909";
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function drawFace(mood) {
  // Eyes change shape for laughing; other expressions retain the character's
  // large signature eyes with different pupil sizes and highlights.
  if (mood === "laugh") {
    ctx.beginPath();
    ctx.moveTo(252, 236);
    ctx.quadraticCurveTo(290, 196, 328, 236);
    ctx.moveTo(363, 234);
    ctx.quadraticCurveTo(397, 197, 429, 233);
    faceStroke(8);
  } else {
    const excited = mood === "excited";
    ellipse(291, 236, 48, excited ? 58 : 54, "#fff", "#090909", 6);
    ellipse(397, 236, 43, excited ? 57 : 53, "#fff", "#090909", 6);
    ellipse(301, 239, excited ? 35 : 31, excited ? 47 : 43, "#050505", null);
    ellipse(400, 239, excited ? 33 : 29, excited ? 46 : 42, "#050505", null);
    if (excited) {
      ellipse(289, 219, 8, 11, "#fff", null);
      ellipse(388, 219, 8, 11, "#fff", null);
    }
  }

  // Eyebrows communicate the emotional direction.
  ctx.beginPath();
  if (mood === "sad") {
    ctx.moveTo(259, 157);
    ctx.quadraticCurveTo(284, 143, 308, 166);
    ctx.moveTo(379, 166);
    ctx.quadraticCurveTo(401, 143, 423, 158);
  } else if (mood === "angry") {
    ctx.moveTo(258, 151);
    ctx.lineTo(309, 169);
    ctx.moveTo(379, 169);
    ctx.lineTo(426, 150);
  } else if (mood === "excited") {
    ctx.moveTo(255, 150);
    ctx.quadraticCurveTo(282, 130, 309, 150);
    ctx.moveTo(378, 150);
    ctx.quadraticCurveTo(402, 130, 427, 151);
  } else if (mood !== "laugh") {
    ctx.moveTo(263, 164);
    ctx.bezierCurveTo(277, 151, 295, 150, 305, 154);
    ctx.moveTo(383, 155);
    ctx.bezierCurveTo(398, 151, 414, 157, 421, 169);
  }
  faceStroke(6);

  // Nose.
  ctx.beginPath();
  ctx.moveTo(347, 266);
  ctx.bezierCurveTo(360, 261, 365, 277, 353, 281);
  ctx.lineTo(347, 280);
  faceStroke(5);

  // Mouth.
  ctx.beginPath();
  if (mood === "sad") {
    ctx.moveTo(316, 318);
    ctx.quadraticCurveTo(344, 291, 373, 318);
    faceStroke(6);
  } else if (mood === "happy") {
    ctx.moveTo(315, 299);
    ctx.bezierCurveTo(334, 311, 357, 313, 373, 301);
    faceStroke(5);
  } else if (mood === "angry") {
    ctx.moveTo(318, 315);
    ctx.quadraticCurveTo(345, 298, 371, 314);
    faceStroke(7);
  } else {
    ctx.moveTo(311, 298);
    ctx.bezierCurveTo(326, 303, 361, 303, 379, 296);
    ctx.bezierCurveTo(378, 334, 324, 345, 311, 298);
    ctx.closePath();
    path("#6d1822", "#090909", 6);

    // Teeth and tongue inside the open smile.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(311, 298);
    ctx.bezierCurveTo(326, 303, 361, 303, 379, 296);
    ctx.bezierCurveTo(378, 334, 324, 345, 311, 298);
    ctx.clip();
    ctx.fillStyle = "white";
    ctx.fillRect(312, 295, 68, 14);
    if (mood === "laugh") {
      ellipse(347, 334, 25, 13, "#ef6b72", null);
    }
    ctx.restore();
  }
}

window.addEventListener("resize", resize);
resize();
