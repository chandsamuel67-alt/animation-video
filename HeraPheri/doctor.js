// Full doctor character drawn entirely with Canvas 2D paths.
document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#eef5f7";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const W = 520;
const H = 760;
const TAU = Math.PI * 2;
const INK = "#111318";
const SKIN = "#c9793d";

function shape(fill, width = 7, stroke = INK) {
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

function oval(x, y, rx, ry, fill, stroke = null, width = 6, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
  shape(fill, width, stroke);
}

function drawDoctor() {
  oval(268, 710, 142, 19, "rgba(37,71,84,.2)");

  // Shoes.
  ctx.beginPath();
  ctx.moveTo(171, 657); ctx.bezierCurveTo(156, 677, 118, 688, 105, 700); ctx.bezierCurveTo(114, 716, 177, 716, 203, 700); ctx.lineTo(201, 663); ctx.closePath();
  shape("#4d2519", 8);
  ctx.beginPath();
  ctx.moveTo(312, 661); ctx.bezierCurveTo(324, 681, 350, 690, 361, 703); ctx.bezierCurveTo(352, 718, 300, 717, 283, 700); ctx.lineTo(284, 663); ctx.closePath();
  shape("#4d2519", 8);

  // Shoe texture.
  ctx.beginPath();
  ctx.moveTo(126, 695); ctx.quadraticCurveTo(157, 681, 190, 691);
  ctx.moveTo(298, 691); ctx.quadraticCurveTo(325, 682, 349, 698);
  ctx.moveTo(145, 687); ctx.lineTo(165, 700); ctx.moveTo(160, 681); ctx.lineTo(180, 695);
  ctx.moveTo(308, 686); ctx.lineTo(330, 699);
  line(3, "#27130e");

  // Dark blue trouser legs.
  ctx.beginPath();
  ctx.moveTo(175, 389); ctx.lineTo(246, 389); ctx.lineTo(216, 671); ctx.bezierCurveTo(202, 682, 172, 678, 166, 664); ctx.closePath();
  shape("#163f58", 8);
  ctx.beginPath();
  ctx.moveTo(245, 389); ctx.lineTo(315, 391); ctx.lineTo(330, 668); ctx.bezierCurveTo(318, 680, 288, 679, 280, 664); ctx.closePath();
  shape("#163f58", 8);
  ctx.beginPath(); ctx.moveTo(246, 402); ctx.lineTo(247, 641); line(4, "#0c2c40");

  // Hands behind coat sleeves.
  ctx.beginPath();
  ctx.moveTo(126, 381); ctx.bezierCurveTo(113, 410, 116, 449, 128, 468); ctx.bezierCurveTo(137, 479, 146, 469, 141, 456); ctx.bezierCurveTo(152, 476, 163, 465, 154, 448); ctx.lineTo(156, 389); ctx.closePath();
  shape(SKIN, 7);
  ctx.beginPath();
  ctx.moveTo(348, 382); ctx.bezierCurveTo(363, 414, 359, 450, 346, 469); ctx.bezierCurveTo(337, 480, 326, 468, 333, 454); ctx.bezierCurveTo(319, 474, 309, 459, 320, 444); ctx.lineTo(317, 387); ctx.closePath();
  shape(SKIN, 7);

  // Shirt underneath the coat.
  ctx.beginPath();
  ctx.moveTo(196, 185); ctx.lineTo(279, 184); ctx.lineTo(300, 411); ctx.lineTo(178, 411); ctx.closePath();
  shape("#2f819c", 7);

  // Tie.
  ctx.beginPath(); ctx.moveTo(228, 202); ctx.lineTo(247, 202); ctx.lineTo(253, 222); ctx.lineTo(241, 235); ctx.lineTo(224, 220); ctx.closePath(); shape("#235a70", 5);
  ctx.beginPath(); ctx.moveTo(241, 234); ctx.lineTo(254, 365); ctx.lineTo(233, 384); ctx.lineTo(214, 365); ctx.lineTo(224, 234); ctx.closePath(); shape("#176078", 6);

  // Belt visible below coat opening.
  ctx.fillStyle = "#704020"; ctx.fillRect(184, 383, 116, 22);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(184, 383, 116, 22);
  ctx.strokeStyle = "#c78a46"; ctx.lineWidth = 5; ctx.strokeRect(226, 386, 28, 16);

  // Long white lab coat.
  ctx.beginPath();
  ctx.moveTo(188, 185); ctx.bezierCurveTo(161, 194, 139, 209, 129, 240); ctx.lineTo(116, 412); ctx.bezierCurveTo(123, 423, 145, 424, 158, 413); ctx.lineTo(166, 506); ctx.bezierCurveTo(191, 518, 215, 519, 237, 514); ctx.lineTo(237, 227); ctx.closePath();
  shape("#fbfbf8", 8);
  ctx.beginPath();
  ctx.moveTo(283, 185); ctx.bezierCurveTo(317, 194, 340, 211, 350, 243); ctx.lineTo(362, 411); ctx.bezierCurveTo(352, 423, 331, 424, 318, 412); ctx.lineTo(313, 506); ctx.bezierCurveTo(286, 518, 261, 519, 237, 514); ctx.lineTo(237, 227); ctx.closePath();
  shape("#fbfbf8", 8);

  // Lapels.
  ctx.beginPath(); ctx.moveTo(190, 188); ctx.lineTo(220, 178); ctx.lineTo(237, 227); ctx.lineTo(204, 253); ctx.lineTo(180, 207); ctx.closePath(); shape("#f4f4ef", 5);
  ctx.beginPath(); ctx.moveTo(282, 187); ctx.lineTo(254, 177); ctx.lineTo(237, 227); ctx.lineTo(269, 252); ctx.lineTo(297, 207); ctx.closePath(); shape("#f4f4ef", 5);

  // Coat pocket.
  ctx.beginPath(); ctx.moveTo(271, 335); ctx.lineTo(325, 331); ctx.lineTo(321, 397); ctx.quadraticCurveTo(293, 407, 272, 394); ctx.closePath(); shape("#fff", 5, "#747a7d");
  ctx.beginPath(); ctx.moveTo(147, 282); ctx.lineTo(194, 282); line(5, "#8b8f91");

  // Neck.
  ctx.beginPath(); ctx.moveTo(208, 147); ctx.lineTo(207, 190); ctx.quadraticCurveTo(237, 216, 266, 189); ctx.lineTo(265, 143); ctx.closePath(); shape(SKIN, 7);

  // Ears and head.
  oval(178, 104, 21, 30, SKIN, INK, 6, -0.1);
  oval(297, 105, 21, 30, SKIN, INK, 6, 0.1);
  ctx.beginPath(); ctx.moveTo(188, 49); ctx.bezierCurveTo(209, 20, 266, 20, 287, 54); ctx.bezierCurveTo(305, 85, 294, 146, 266, 169); ctx.bezierCurveTo(239, 191, 205, 175, 190, 146); ctx.bezierCurveTo(176, 119, 173, 75, 188, 49); ctx.closePath(); shape(SKIN, 8);

  // Styled black hair.
  ctx.beginPath(); ctx.moveTo(178, 91); ctx.bezierCurveTo(158, 61, 178, 25, 213, 14); ctx.bezierCurveTo(247, 2, 282, 18, 292, 43); ctx.bezierCurveTo(316, 41, 310, 66, 291, 77); ctx.lineTo(280, 57); ctx.bezierCurveTo(247, 67, 214, 55, 184, 72); ctx.closePath(); shape("#14151a", 8);
  ctx.beginPath(); ctx.moveTo(184, 49); ctx.quadraticCurveTo(210, 27, 235, 34); ctx.moveTo(225, 26); ctx.quadraticCurveTo(257, 18, 278, 43); line(4, "#34343a");

  // Friendly eyes and brows.
  ctx.beginPath(); ctx.moveTo(193, 88); ctx.quadraticCurveTo(210, 78, 226, 87); ctx.moveTo(249, 87); ctx.quadraticCurveTo(267, 77, 281, 88); line(7);
  oval(211, 106, 16, 19, "white", INK, 5); oval(266, 105, 16, 19, "white", INK, 5);
  oval(215, 108, 7, 10, "#3c291c"); oval(262, 108, 7, 10, "#3c291c");
  oval(217, 105, 2.5, 4, "white"); oval(264, 105, 2.5, 4, "white");

  // Nose and smile.
  ctx.beginPath(); ctx.moveTo(239, 108); ctx.quadraticCurveTo(232, 132, 244, 134); line(5);
  ctx.beginPath(); ctx.moveTo(207, 145); ctx.quadraticCurveTo(238, 165, 270, 142); ctx.quadraticCurveTo(239, 174, 207, 145); ctx.closePath(); shape("white", 5);

  // Stethoscope tubing around neck.
  ctx.beginPath(); ctx.moveTo(198, 184); ctx.bezierCurveTo(163, 204, 157, 245, 165, 273); ctx.moveTo(274, 182); ctx.bezierCurveTo(309, 203, 306, 238, 286, 270); line(9, "#26353a");
  ctx.beginPath(); ctx.moveTo(165, 273); ctx.bezierCurveTo(166, 306, 195, 312, 211, 288); ctx.moveTo(286, 270); ctx.bezierCurveTo(270, 300, 239, 305, 224, 279); line(6, "#26353a");
  oval(164, 275, 16, 16, "#68777b", INK, 5);
  oval(164, 275, 10, 10, "#879397");
  oval(224, 278, 6, 6, "#d1d7d8", INK, 3);
}

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawDoctor();
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const height = Math.min(innerHeight - 24, 780);
  const width = height * W / H;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  draw();
}

addEventListener("resize", resize);
resize();
