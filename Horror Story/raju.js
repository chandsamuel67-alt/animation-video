// Raju — canvas character for the horror story.
// Everything is drawn with Canvas 2D; there are no image assets or scenery.
(function () {
  "use strict";

  const W = 520;
  const H = 760;
  const TAU = Math.PI * 2;
  const INK = "#111317";
  const OUTLINE = "#08090b";
  const SKIN = "#a96842";
  const SKIN_LIGHT = "#c1845b";
  const SKIN_SHADOW = "#76442f";
  const HOODIE = "#17191d";
  const HOODIE_LIGHT = "#24272d";
  const TROUSERS = "#202126";

  function path(ctx, commands, fill, stroke = OUTLINE, width = 5) {
    ctx.beginPath();
    commands(ctx);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    }
  }

  function ellipse(ctx, x, y, rx, ry, fill, stroke = OUTLINE, width = 4) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(ctx, commands, color = OUTLINE, width = 4) {
    ctx.beginPath();
    commands(ctx);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function drawRaju(ctx, x = 0, y = 0, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Back hood.
    path(ctx, (p) => {
      p.moveTo(164, 227); p.bezierCurveTo(166, 188, 198, 165, 257, 164);
      p.bezierCurveTo(316, 164, 351, 188, 355, 231);
      p.lineTo(335, 297); p.lineTo(181, 297); p.closePath();
    }, "#101216", OUTLINE, 6);

    // Neck.
    path(ctx, (p) => {
      p.moveTo(224, 211); p.lineTo(222, 259); p.quadraticCurveTo(258, 282, 294, 258);
      p.lineTo(292, 210); p.closePath();
    }, SKIN_SHADOW, OUTLINE, 5);

    // Ears.
    ellipse(ctx, 177, 148, 22, 31, SKIN, OUTLINE, 5);
    ellipse(ctx, 337, 148, 22, 31, SKIN, OUTLINE, 5);
    line(ctx, (p) => { p.moveTo(174, 144); p.quadraticCurveTo(188, 137, 186, 156); p.quadraticCurveTo(179, 160, 177, 169); }, SKIN_SHADOW, 4);
    line(ctx, (p) => { p.moveTo(340, 144); p.quadraticCurveTo(326, 137, 328, 156); }, SKIN_SHADOW, 4);

    // Long, slightly gaunt face.
    path(ctx, (p) => {
      p.moveTo(184, 101); p.bezierCurveTo(188, 48, 222, 28, 260, 29);
      p.bezierCurveTo(307, 29, 332, 61, 331, 111);
      p.bezierCurveTo(332, 169, 314, 214, 276, 239);
      p.bezierCurveTo(264, 247, 250, 247, 238, 240);
      p.bezierCurveTo(198, 216, 180, 164, 184, 101); p.closePath();
    }, SKIN, OUTLINE, 6);

    // Face warmth and under-eye shadows.
    ellipse(ctx, 209, 171, 19, 11, "rgba(93,46,34,.20)", null);
    ellipse(ctx, 302, 171, 19, 11, "rgba(93,46,34,.20)", null);

    // Brows, raised toward the middle.
    line(ctx, (p) => { p.moveTo(196, 110); p.quadraticCurveTo(217, 95, 238, 112); }, "#17110f", 7);
    line(ctx, (p) => { p.moveTo(277, 112); p.quadraticCurveTo(297, 94, 319, 109); }, "#17110f", 7);

    // Large worried eyes.
    ellipse(ctx, 218, 139, 22, 27, "#eee6d5", OUTLINE, 5);
    ellipse(ctx, 298, 139, 22, 27, "#eee6d5", OUTLINE, 5);
    ellipse(ctx, 221, 143, 10, 15, "#4b2d20", OUTLINE, 3);
    ellipse(ctx, 295, 143, 10, 15, "#4b2d20", OUTLINE, 3);
    ellipse(ctx, 221, 145, 5, 8, "#08090a", null);
    ellipse(ctx, 295, 145, 5, 8, "#08090a", null);
    ellipse(ctx, 218, 139, 2.5, 4, "#ffffff", null);
    ellipse(ctx, 292, 139, 2.5, 4, "#ffffff", null);

    // Nose and anxious mouth.
    line(ctx, (p) => { p.moveTo(257, 144); p.bezierCurveTo(253, 166, 249, 179, 258, 184); p.quadraticCurveTo(267, 187, 272, 181); }, SKIN_SHADOW, 4);
    line(ctx, (p) => { p.moveTo(230, 207); p.quadraticCurveTo(258, 192, 285, 208); }, "#4b2822", 5);
    line(ctx, (p) => { p.moveTo(239, 211); p.quadraticCurveTo(258, 205, 277, 211); }, "rgba(255,190,160,.45)", 2);

    // Messy black hair, layered over the forehead.
    path(ctx, (p) => {
      p.moveTo(178, 112); p.bezierCurveTo(168, 74, 188, 37, 220, 30);
      p.quadraticCurveTo(218, 10, 240, 24); p.quadraticCurveTo(251, 2, 264, 25);
      p.quadraticCurveTo(284, 4, 286, 29); p.quadraticCurveTo(313, 13, 307, 40);
      p.quadraticCurveTo(339, 34, 326, 62); p.quadraticCurveTo(345, 67, 327, 91);
      p.lineTo(321, 112); p.quadraticCurveTo(306, 81, 291, 73);
      p.quadraticCurveTo(282, 102, 270, 72); p.quadraticCurveTo(248, 100, 247, 70);
      p.quadraticCurveTo(224, 98, 226, 66); p.quadraticCurveTo(202, 94, 205, 72);
      p.quadraticCurveTo(188, 87, 178, 112); p.closePath();
    }, "#101114", OUTLINE, 6);
    line(ctx, (p) => { p.moveTo(199, 57); p.quadraticCurveTo(227, 39, 253, 43); p.moveTo(263, 39); p.quadraticCurveTo(293, 35, 315, 54); }, "#292b30", 3);

    // Legs behind the torso.
    path(ctx, (p) => {
      p.moveTo(188, 472); p.lineTo(181, 671); p.quadraticCurveTo(207, 686, 235, 673);
      p.lineTo(257, 510); p.lineTo(266, 510); p.lineTo(282, 673);
      p.quadraticCurveTo(311, 686, 337, 670); p.lineTo(331, 472); p.closePath();
    }, TROUSERS, OUTLINE, 7);
    line(ctx, (p) => { p.moveTo(260, 500); p.lineTo(259, 643); }, "#101115", 5);
    line(ctx, (p) => { p.moveTo(200, 518); p.quadraticCurveTo(222, 528, 247, 523); p.moveTo(278, 523); p.quadraticCurveTo(302, 528, 323, 517); }, "#34363d", 3);

    // Sandals and visible toes.
    path(ctx, (p) => { p.moveTo(178, 664); p.quadraticCurveTo(207, 653, 238, 670); p.lineTo(239, 704); p.quadraticCurveTo(199, 718, 169, 696); p.closePath(); }, "#342923", OUTLINE, 6);
    path(ctx, (p) => { p.moveTo(281, 670); p.quadraticCurveTo(311, 653, 340, 665); p.lineTo(349, 696); p.quadraticCurveTo(317, 716, 278, 704); p.closePath(); }, "#342923", OUTLINE, 6);
    path(ctx, (p) => { p.moveTo(178, 675); p.quadraticCurveTo(207, 660, 233, 680); p.lineTo(228, 692); p.quadraticCurveTo(203, 676, 176, 690); }, "#171718", null);
    path(ctx, (p) => { p.moveTo(287, 680); p.quadraticCurveTo(313, 660, 339, 676); p.lineTo(342, 691); p.quadraticCurveTo(313, 677, 289, 693); }, "#171718", null);
    for (let i = 0; i < 4; i++) {
      ellipse(ctx, 183 + i * 13, 691 + Math.abs(1.5 - i) * 2, 6, 5, SKIN, null);
      ellipse(ctx, 294 + i * 13, 691 + Math.abs(1.5 - i) * 2, 6, 5, SKIN, null);
    }

    // Hoodie torso.
    path(ctx, (p) => {
      p.moveTo(177, 251); p.bezierCurveTo(203, 232, 222, 229, 235, 249);
      p.quadraticCurveTo(258, 270, 282, 249); p.bezierCurveTo(296, 228, 318, 234, 340, 251);
      p.bezierCurveTo(366, 286, 367, 389, 352, 481);
      p.bezierCurveTo(304, 501, 215, 501, 165, 480);
      p.bezierCurveTo(150, 385, 150, 288, 177, 251); p.closePath();
    }, HOODIE, OUTLINE, 7);
    path(ctx, (p) => { p.moveTo(204, 248); p.quadraticCurveTo(257, 296, 311, 248); p.quadraticCurveTo(289, 226, 282, 239); p.quadraticCurveTo(258, 263, 234, 239); p.quadraticCurveTo(226, 226, 204, 248); p.closePath(); }, "#22252a", OUTLINE, 5);

    // Sleeves and hands.
    path(ctx, (p) => { p.moveTo(177, 258); p.bezierCurveTo(139, 274, 124, 343, 120, 425); p.quadraticCurveTo(137, 442, 158, 428); p.lineTo(190, 316); p.closePath(); }, HOODIE, OUTLINE, 7);
    path(ctx, (p) => { p.moveTo(339, 258); p.bezierCurveTo(378, 277, 390, 346, 396, 425); p.quadraticCurveTo(378, 443, 358, 428); p.lineTo(326, 315); p.closePath(); }, HOODIE, OUTLINE, 7);
    path(ctx, (p) => { p.moveTo(120, 421); p.quadraticCurveTo(113, 450, 126, 469); p.quadraticCurveTo(136, 480, 146, 468); p.lineTo(155, 430); p.closePath(); }, SKIN, OUTLINE, 5);
    path(ctx, (p) => { p.moveTo(361, 429); p.lineTo(370, 469); p.quadraticCurveTo(381, 480, 391, 468); p.quadraticCurveTo(402, 449, 396, 421); p.closePath(); }, SKIN, OUTLINE, 5);
    line(ctx, (p) => { p.moveTo(126, 441); p.lineTo(127, 461); p.moveTo(137, 439); p.lineTo(139, 462); p.moveTo(384, 439); p.lineTo(382, 462); }, SKIN_SHADOW, 3);

    // Ribbed cuffs, pouch pocket, seams, and drawstrings.
    path(ctx, (p) => { p.moveTo(119, 413); p.quadraticCurveTo(138, 425, 158, 416); p.lineTo(158, 438); p.quadraticCurveTo(137, 447, 118, 434); p.closePath(); }, "#24272c", OUTLINE, 4);
    path(ctx, (p) => { p.moveTo(358, 416); p.quadraticCurveTo(378, 425, 397, 413); p.lineTo(399, 434); p.quadraticCurveTo(379, 447, 358, 438); p.closePath(); }, "#24272c", OUTLINE, 4);
    path(ctx, (p) => { p.moveTo(205, 390); p.quadraticCurveTo(258, 366, 311, 390); p.lineTo(325, 456); p.quadraticCurveTo(258, 472, 191, 456); p.closePath(); }, "#1b1d21", "#30333a", 4);
    line(ctx, (p) => { p.moveTo(231, 397); p.lineTo(213, 426); p.moveTo(285, 397); p.lineTo(304, 426); }, "#30333a", 3);
    line(ctx, (p) => { p.moveTo(237, 269); p.lineTo(232, 330); p.moveTo(280, 269); p.lineTo(284, 330); }, "#666970", 3);
    ellipse(ctx, 232, 333, 4, 7, "#777a81", OUTLINE, 2);
    ellipse(ctx, 284, 333, 4, 7, "#777a81", OUTLINE, 2);
    line(ctx, (p) => { p.moveTo(170, 473); p.quadraticCurveTo(258, 487, 348, 473); }, "#34373d", 4);

    ctx.restore();
  }

  // Reusable API for later scene files.
  window.RajuCharacter = { width: W, height: H, draw: drawRaju };

  // Standalone preview when this file is loaded directly by a page.
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-label", "Raju character");
  document.body.appendChild(canvas);
  document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#292c31";

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssScale = Math.min((innerWidth - 24) / W, (innerHeight - 24) / H, 1);
    canvas.style.width = `${W * cssScale}px`;
    canvas.style.height = `${H * cssScale}px`;
    canvas.width = Math.round(W * cssScale * dpr);
    canvas.height = Math.round(H * cssScale * dpr);
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRaju(ctx, 0, 0, cssScale * dpr);
  }

  addEventListener("resize", resize);
  resize();
})();
