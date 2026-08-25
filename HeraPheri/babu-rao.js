// Babu Rao is drawn entirely with Canvas 2D paths—no image or SVG assets.
document.body.style.cssText = `
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #e9f1f5;
`;

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const W = 620;
const H = 700;
const TAU = Math.PI * 2;
const INK = "#090909";
const SKIN = "#b87855";

function shape(fill, width = 8, stroke = INK) {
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

function line(width = 7, color = INK) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function oval(x, y, rx, ry, fill, stroke = null, width = 7, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
  shape(fill, width, stroke);
}

function drawBabuRao() {
  // Ground shadow.
  oval(313, 637, 170, 22, "rgba(51,72,85,.24)");

  ctx.save();
  ctx.translate(306, 342);
  ctx.rotate(-0.075);
  ctx.translate(-306, -342);

  // Rounded sandal soles sit behind the feet.
  ctx.beginPath();
  ctx.moveTo(196, 641);
  ctx.quadraticCurveTo(235, 632, 278, 640);
  ctx.quadraticCurveTo(282, 651, 269, 655);
  ctx.lineTo(209, 656);
  ctx.quadraticCurveTo(195, 654, 196, 641);
  ctx.closePath();
  shape("#493026", 7);

  ctx.beginPath();
  ctx.moveTo(327, 642);
  ctx.quadraticCurveTo(369, 633, 410, 644);
  ctx.quadraticCurveTo(414, 654, 400, 658);
  ctx.lineTo(339, 657);
  ctx.quadraticCurveTo(326, 655, 327, 642);
  ctx.closePath();
  shape("#493026", 7);

  // Tapered calves, narrow ankles, and naturally rounded bare feet.
  ctx.beginPath();
  ctx.moveTo(226, 568);
  ctx.bezierCurveTo(230, 591, 235, 611, 239, 625);
  ctx.bezierCurveTo(222, 628, 204, 634, 201, 643);
  ctx.bezierCurveTo(205, 650, 219, 651, 235, 649);
  ctx.lineTo(267, 648);
  ctx.bezierCurveTo(278, 646, 281, 638, 274, 633);
  ctx.bezierCurveTo(266, 627, 267, 594, 276, 568);
  ctx.closePath();
  shape(SKIN, 8);

  ctx.beginPath();
  ctx.moveTo(338, 568);
  ctx.bezierCurveTo(345, 591, 349, 613, 348, 628);
  ctx.bezierCurveTo(335, 632, 329, 638, 331, 646);
  ctx.bezierCurveTo(338, 652, 352, 652, 367, 650);
  ctx.lineTo(401, 650);
  ctx.bezierCurveTo(412, 647, 413, 640, 404, 635);
  ctx.bezierCurveTo(393, 629, 383, 625, 376, 624);
  ctx.bezierCurveTo(380, 606, 383, 587, 384, 568);
  ctx.closePath();
  shape(SKIN, 8);

  // Sandal straps wrap over each foot.
  ctx.beginPath();
  ctx.moveTo(213, 635); ctx.quadraticCurveTo(239, 617, 270, 635);
  ctx.moveTo(337, 638); ctx.quadraticCurveTo(365, 619, 398, 638);
  line(8, "#5b3a2c");

  // Small toe lines add definition without clutter.
  ctx.beginPath();
  ctx.moveTo(208, 643); ctx.lineTo(218, 642);
  ctx.moveTo(222, 646); ctx.lineTo(231, 644);
  ctx.moveTo(393, 643); ctx.lineTo(402, 645);
  ctx.moveTo(380, 645); ctx.lineTo(389, 646);
  line(3, "#7f4d38");

  // Traditional white dhoti/lower garment.
  ctx.beginPath();
  ctx.moveTo(180, 463);
  ctx.bezierCurveTo(234, 446, 388, 445, 452, 466);
  ctx.lineTo(439, 584);
  ctx.bezierCurveTo(411, 596, 368, 599, 329, 591);
  ctx.lineTo(310, 553);
  ctx.lineTo(292, 591);
  ctx.bezierCurveTo(252, 599, 210, 593, 184, 579);
  ctx.closePath();
  shape("#eeeadd", 10);

  // Dhoti folds.
  ctx.beginPath();
  ctx.moveTo(247, 478); ctx.quadraticCurveTo(259, 530, 252, 577);
  ctx.moveTo(310, 472); ctx.lineTo(310, 553);
  ctx.moveTo(379, 477); ctx.quadraticCurveTo(364, 531, 372, 582);
  line(5, "#c9c5b9");

  // Back arm.
  ctx.beginPath();
  ctx.moveTo(174, 383);
  ctx.bezierCurveTo(125, 410, 101, 484, 99, 553);
  ctx.bezierCurveTo(98, 578, 124, 581, 134, 558);
  ctx.bezierCurveTo(154, 508, 167, 458, 211, 428);
  ctx.closePath();
  shape(SKIN, 9);

  // White vest and forward-leaning torso.
  ctx.beginPath();
  ctx.moveTo(188, 354);
  ctx.bezierCurveTo(222, 322, 286, 310, 347, 322);
  ctx.bezierCurveTo(424, 337, 478, 391, 486, 486);
  ctx.lineTo(477, 496);
  ctx.bezierCurveTo(396, 522, 248, 523, 161, 496);
  ctx.bezierCurveTo(143, 451, 151, 397, 188, 354);
  ctx.closePath();
  shape("#f7f7f1", 10);

  // Vest neck opening and chest.
  ctx.beginPath();
  ctx.moveTo(252, 335);
  ctx.bezierCurveTo(249, 393, 271, 427, 316, 432);
  ctx.bezierCurveTo(357, 433, 380, 396, 383, 337);
  ctx.strokeStyle = "#c9c9c3";
  ctx.lineWidth = 8;
  ctx.stroke();

  // Front arm.
  ctx.beginPath();
  ctx.moveTo(453, 402);
  ctx.bezierCurveTo(493, 441, 505, 508, 502, 564);
  ctx.bezierCurveTo(500, 591, 472, 594, 463, 568);
  ctx.bezierCurveTo(454, 520, 446, 469, 418, 437);
  ctx.closePath();
  shape(SKIN, 9);

  // Neck.
  ctx.beginPath();
  ctx.moveTo(255, 293);
  ctx.lineTo(257, 355);
  ctx.bezierCurveTo(278, 381, 348, 383, 379, 348);
  ctx.lineTo(380, 282);
  ctx.closePath();
  shape(SKIN, 8);

  // Ears.
  oval(214, 229, 30, 42, SKIN, INK, 8, -0.12);
  oval(422, 230, 29, 42, SKIN, INK, 8, 0.12);

  // Head with broad cheeks and puzzled forward tilt.
  ctx.beginPath();
  ctx.moveTo(239, 98);
  ctx.bezierCurveTo(277, 61, 368, 61, 407, 104);
  ctx.bezierCurveTo(437, 138, 440, 224, 414, 283);
  ctx.bezierCurveTo(389, 340, 348, 366, 307, 357);
  ctx.bezierCurveTo(260, 346, 226, 299, 216, 241);
  ctx.bezierCurveTo(206, 183, 211, 129, 239, 98);
  ctx.closePath();
  shape(SKIN, 9);

  // Short, dense black hair.
  ctx.beginPath();
  ctx.moveTo(222, 177);
  ctx.bezierCurveTo(207, 122, 234, 73, 284, 54);
  ctx.bezierCurveTo(336, 34, 403, 60, 425, 112);
  ctx.bezierCurveTo(434, 135, 431, 163, 422, 185);
  ctx.lineTo(404, 154);
  ctx.bezierCurveTo(366, 145, 324, 139, 279, 151);
  ctx.bezierCurveTo(253, 156, 237, 166, 222, 177);
  ctx.closePath();
  shape("#151515", 9);

  // Hair texture.
  ctx.beginPath();
  ctx.moveTo(251, 102); ctx.quadraticCurveTo(271, 78, 292, 86);
  ctx.moveTo(298, 77); ctx.quadraticCurveTo(321, 58, 342, 77);
  ctx.moveTo(350, 77); ctx.quadraticCurveTo(379, 68, 397, 95);
  line(5, "#343434");

  // Heavy worried brows.
  ctx.beginPath();
  ctx.moveTo(246, 172); ctx.quadraticCurveTo(278, 154, 304, 176);
  ctx.moveTo(341, 175); ctx.quadraticCurveTo(373, 153, 400, 176);
  line(8);

  // Eyes behind the lenses.
  oval(276, 207, 24, 29, "#f6efe6", INK, 5);
  oval(372, 207, 24, 29, "#f6efe6", INK, 5);
  oval(282, 211, 10, 14, INK);
  oval(378, 211, 10, 14, INK);
  oval(278, 207, 3, 5, "white");
  oval(374, 207, 3, 5, "white");

  // Signature large gold-rimmed glasses.
  ctx.save();
  ctx.strokeStyle = "#c6a05c";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(232, 170, 87, 76, 27);
  ctx.roundRect(329, 170, 87, 76, 27);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(319, 191); ctx.quadraticCurveTo(324, 184, 329, 191); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(234, 184); ctx.lineTo(214, 175); ctx.moveTo(415, 184); ctx.lineTo(433, 175); ctx.stroke();
  ctx.restore();

  // Lens reflections.
  ctx.beginPath();
  ctx.moveTo(247, 184); ctx.lineTo(269, 178);
  ctx.moveTo(344, 184); ctx.lineTo(366, 178);
  line(4, "rgba(255,255,255,.75)");

  // Broad nose.
  ctx.beginPath();
  ctx.moveTo(313, 209);
  ctx.bezierCurveTo(307, 244, 300, 259, 322, 265);
  ctx.bezierCurveTo(342, 269, 349, 257, 341, 249);
  line(6);

  // Shocked, confused open mouth.
  ctx.beginPath();
  ctx.ellipse(330, 302, 24, 18, 0.1, 0, TAU);
  shape("#4e1d20", 7);
  ctx.beginPath(); ctx.moveTo(312, 296); ctx.quadraticCurveTo(330, 287, 348, 297); line(4, "#f3b3a4");

  // Gold glasses chain hanging down both cheeks.
  ctx.beginPath();
  ctx.moveTo(220, 202);
  ctx.bezierCurveTo(211, 263, 220, 339, 252, 389);
  ctx.bezierCurveTo(265, 408, 281, 397, 276, 379);
  ctx.moveTo(430, 202);
  ctx.bezierCurveTo(437, 276, 428, 340, 405, 390);
  ctx.bezierCurveTo(398, 405, 386, 402, 384, 387);
  line(5, "#c6a05c");

  // Simple gold neck chain visible above the vest.
  ctx.beginPath();
  ctx.moveTo(275, 354);
  ctx.bezierCurveTo(288, 410, 358, 420, 380, 350);
  line(5, "#c6a05c");

  ctx.restore();
}

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawBabuRao();
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const height = Math.min(window.innerHeight - 24, 720);
  const width = height * W / H;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  draw();
}

window.addEventListener("resize", resize);
resize();
