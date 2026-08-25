// Reusable bicycle drawn entirely with Canvas 2D paths.
document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#eef4f6";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const W = 760;
const H = 520;
const TAU = Math.PI * 2;

function strokePath(context, width, color = "#111318") {
  context.strokeStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke();
}

function bicycleWheel(context, x, y, radius) {
  // Tire and sidewall.
  context.beginPath(); context.arc(x, y, radius, 0, TAU); context.fillStyle = "#17212d"; context.fill(); strokePath(context, 7);
  context.beginPath(); context.arc(x, y, radius - 12, 0, TAU); context.fillStyle = "#445465"; context.fill(); strokePath(context, 4, "#0e141b");
  context.beginPath(); context.arc(x, y, radius - 23, 0, TAU); context.fillStyle = "#f4f6f5"; context.fill(); strokePath(context, 6, "#111318");

  // Spokes.
  context.strokeStyle = "#aab6bc";
  context.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const angle = i * TAU / 16;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + Math.cos(angle) * (radius - 26), y + Math.sin(angle) * (radius - 26));
    context.stroke();
  }
  context.beginPath(); context.arc(x, y, 9, 0, TAU); context.fillStyle = "#c5ced1"; context.fill(); strokePath(context, 4);

  // Tire highlights and tread marks.
  context.strokeStyle = "#718496"; context.lineWidth = 5; context.lineCap = "round";
  context.beginPath(); context.arc(x, y, radius - 7, 3.42, 4.45); context.stroke();
  for (let i = 0; i < 7; i++) {
    const a = 3.55 + i * .14;
    context.beginPath();
    context.moveTo(x + Math.cos(a) * (radius - 4), y + Math.sin(a) * (radius - 4));
    context.lineTo(x + Math.cos(a) * (radius - 11), y + Math.sin(a) * (radius - 11));
    context.stroke();
  }
}

function drawCycle(context, x, y, scale = 1, wheelRotation = 0) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);

  // Ground shadow.
  context.beginPath();
  context.ellipse(0, 153, 285, 15, 0, 0, TAU);
  context.fillStyle = "rgba(34,55,67,.18)";
  context.fill();

  const backX = -205;
  const frontX = 205;
  const wheelY = 75;
  const radius = 105;

  // Wheel rotation is retained for later riding animation.
  context.save(); context.translate(backX, wheelY); context.rotate(wheelRotation); context.translate(-backX, -wheelY); bicycleWheel(context, backX, wheelY, radius); context.restore();
  context.save(); context.translate(frontX, wheelY); context.rotate(wheelRotation); context.translate(-frontX, -wheelY); bicycleWheel(context, frontX, wheelY, radius); context.restore();

  // Frame geometry.
  const crankX = -15;
  const crankY = 77;
  const seatJointX = -100;
  const seatJointY = -77;
  const handleJointX = 128;
  const handleJointY = -78;

  function frameLine(ax, ay, bx, by) {
    context.beginPath(); context.moveTo(ax, ay); context.lineTo(bx, by); strokePath(context, 18, "#111318");
    context.beginPath(); context.moveTo(ax, ay); context.lineTo(bx, by); strokePath(context, 11, "#e94742");
    context.beginPath(); context.moveTo(ax + 1, ay - 3); context.lineTo(bx + 1, by - 3); strokePath(context, 3, "#ff7770");
  }

  frameLine(backX, wheelY, crankX, crankY);
  frameLine(backX, wheelY, seatJointX, seatJointY);
  frameLine(seatJointX, seatJointY, crankX, crankY);
  frameLine(seatJointX, seatJointY, handleJointX, handleJointY);
  frameLine(handleJointX, handleJointY, crankX, crankY);
  frameLine(handleJointX, handleJointY, frontX, wheelY);

  // Rear support triangle.
  frameLine(backX, wheelY, -126, -15);

  // Seat post and saddle.
  context.beginPath(); context.moveTo(seatJointX, seatJointY); context.lineTo(-118, -124); strokePath(context, 12, "#111318");
  context.beginPath(); context.moveTo(seatJointX, seatJointY); context.lineTo(-118, -124); strokePath(context, 7, "#d8dee0");
  context.beginPath();
  context.roundRect(-170, -144, 100, 29, 11);
  context.fillStyle = "#202c39"; context.fill(); strokePath(context, 7);
  context.beginPath(); context.moveTo(-158, -138); context.lineTo(-92, -132); strokePath(context, 3, "#526274");

  // Front fork and handle stem.
  context.beginPath(); context.moveTo(frontX, wheelY); context.lineTo(111, -138); strokePath(context, 18, "#111318");
  context.beginPath(); context.moveTo(frontX, wheelY); context.lineTo(111, -138); strokePath(context, 11, "#e94742");
  context.beginPath(); context.moveTo(111, -138); context.lineTo(99, -172); strokePath(context, 10, "#111318");
  context.beginPath(); context.moveTo(111, -138); context.lineTo(99, -172); strokePath(context, 6, "#d6dcde");

  // Curved handlebars with warm grips.
  context.beginPath();
  context.moveTo(99, -172);
  context.bezierCurveTo(130, -185, 153, -174, 151, -145);
  context.bezierCurveTo(149, -126, 131, -118, 113, -111);
  strokePath(context, 14, "#111318");
  context.strokeStyle = "#f5a924"; context.lineWidth = 9; context.stroke();
  context.beginPath(); context.moveTo(98, -174); context.lineTo(72, -174); strokePath(context, 16, "#111318");
  context.beginPath(); context.moveTo(98, -174); context.lineTo(73, -174); strokePath(context, 10, "#f5a924");
  context.beginPath(); context.moveTo(78, -178); context.lineTo(87, -178); strokePath(context, 3, "#fff1a5");

  // Crank, chain ring, and pedals.
  context.beginPath(); context.arc(crankX, crankY, 31, 0, TAU); context.fillStyle = "#b9c4c8"; context.fill(); strokePath(context, 7);
  context.beginPath(); context.arc(crankX, crankY, 7, 0, TAU); context.fillStyle = "#303b40"; context.fill();
  context.beginPath(); context.moveTo(crankX, crankY); context.lineTo(9, 126); strokePath(context, 8);
  context.beginPath(); context.roundRect(4, 124, 48, 12, 5); context.fillStyle = "#8c979b"; context.fill(); strokePath(context, 6);
  context.beginPath(); context.moveTo(crankX, crankY); context.lineTo(-42, 31); strokePath(context, 7);
  context.beginPath(); context.roundRect(-67, 22, 43, 12, 5); context.fillStyle = "#8c979b"; context.fill(); strokePath(context, 5);

  // Chain runs between rear hub and chain ring.
  context.beginPath();
  context.moveTo(backX, wheelY - 8);
  context.lineTo(crankX, crankY - 31);
  context.arc(crankX, crankY, 31, -Math.PI / 2, Math.PI / 2);
  context.lineTo(backX, wheelY + 8);
  context.strokeStyle = "#4c3d32"; context.lineWidth = 5; context.stroke();

  context.restore();
}

// Expose for later Babu Rao riding animation.
window.drawCycle = drawCycle;

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawCycle(ctx, W / 2, 280, 1);
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const width = Math.min(innerWidth - 20, 900);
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
