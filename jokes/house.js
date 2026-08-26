const canvas = document.querySelector('#house');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

function shape(draw, fill, stroke = null, width = 3) {
  ctx.beginPath(); draw(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}

function line(draw, color, width = 3) { shape(draw, null, color, width); }

function room(time) {
  ctx.clearRect(0, 0, W, H);

  // Back and side walls
  const backWall = ctx.createLinearGradient(0, 70, 0, 360);
  backWall.addColorStop(0, '#ffbd47'); backWall.addColorStop(1, '#f39a36');
  shape(p => { p.moveTo(150,76); p.lineTo(685,76); p.lineTo(685,366); p.lineTo(150,366); p.closePath(); }, backWall);
  const sideWall = ctx.createLinearGradient(685, 70, 960, 280);
  sideWall.addColorStop(0, '#f5cf38'); sideWall.addColorStop(1, '#edbc28');
  shape(p => { p.moveTo(685,76); p.lineTo(960,0); p.lineTo(960,405); p.lineTo(685,366); p.closePath(); }, sideWall);
  shape(p => { p.moveTo(0,0); p.lineTo(150,76); p.lineTo(685,76); p.lineTo(960,0); p.closePath(); }, '#c9858a');
  line(p => { p.moveTo(0,0); p.lineTo(150,76); p.lineTo(685,76); p.lineTo(960,0); }, '#e7b0a5', 7);

  // Floor
  const floor = ctx.createLinearGradient(0,350,0,H);
  floor.addColorStop(0,'#a82225'); floor.addColorStop(1,'#721718');
  shape(p => { p.moveTo(0,358); p.lineTo(685,356); p.lineTo(960,405); p.lineTo(960,540); p.lineTo(0,540); p.closePath(); }, floor);
  line(p => { p.moveTo(0,358); p.lineTo(685,356); p.lineTo(960,405); }, '#d16855', 5);

  // Large left glass wall
  shape(p => { p.moveTo(0,8); p.lineTo(145,78); p.lineTo(156,364); p.lineTo(0,467); p.closePath(); }, '#a9e6ed', '#2e4143', 8);
  const glow = .13 + Math.sin(time * .0007) * .035;
  ctx.fillStyle = `rgba(255,255,255,${glow})`;
  ctx.fillRect(7,20,125,330);
  line(p => { p.moveTo(42,28); p.lineTo(48,433); p.moveTo(91,51); p.lineTo(97,399); p.moveTo(4,92); p.lineTo(148,104); p.moveTo(4,162); p.lineTo(151,169); p.moveTo(3,237); p.lineTo(153,237); p.moveTo(2,316); p.lineTo(155,305); p.moveTo(3,391); p.lineTo(155,357); }, '#31494b', 5);
  // Window highlights
  line(p => { p.moveTo(18,180); p.lineTo(28,154); p.lineTo(34,193); p.moveTo(62,272); p.lineTo(72,218); p.lineTo(81,279); }, 'rgba(255,255,255,.55)', 6);

  // Right window
  shape(p => { p.moveTo(820,92); p.lineTo(960,84); p.lineTo(960,317); p.lineTo(818,307); p.closePath(); }, '#48c4df', '#243a3b', 8);
  const sky = ctx.createLinearGradient(820,90,960,310);
  sky.addColorStop(0,'rgba(157,235,248,.7)'); sky.addColorStop(1,'rgba(26,171,210,.25)');
  shape(p => { p.moveTo(826,99); p.lineTo(960,92); p.lineTo(960,308); p.lineTo(826,300); p.closePath(); }, sky);
  line(p => { p.moveTo(878,94); p.lineTo(878,304); p.moveTo(932,91); p.lineTo(932,308); p.moveTo(823,153); p.lineTo(960,151); p.moveTo(822,226); p.lineTo(960,230); }, '#294144', 5);
  line(p => { p.moveTo(837,129); p.lineTo(874,103); p.moveTo(892,210); p.lineTo(928,176); }, 'rgba(255,255,255,.25)', 10);

  // Framed pictures
  const frame = (x,y,w,h) => {
    shape(p => p.rect(x,y,w,h), '#64271e');
    shape(p => p.rect(x+9,y+9,w-18,h-18), '#eee9dd', '#c3b9a9', 2);
  };
  frame(300,130,79,91); frame(413,140,62,74); frame(504,130,80,91);

  // Sofa shadow and body
  ctx.fillStyle = 'rgba(68,7,9,.22)'; ctx.beginPath(); ctx.ellipse(437,399,223,30,0,0,Math.PI*2); ctx.fill();
  shape(p => { p.moveTo(242,264); p.lineTo(619,264); p.lineTo(624,355); p.quadraticCurveTo(432,378,237,352); p.closePath(); }, '#e6372d');
  shape(p => { p.moveTo(278,266); p.lineTo(580,266); p.lineTo(579,325); p.quadraticCurveTo(430,337,277,323); p.closePath(); }, '#bf2526');
  shape(p => { p.moveTo(243,321); p.quadraticCurveTo(429,340,620,321); p.lineTo(620,358); p.quadraticCurveTo(433,382,240,356); p.closePath(); }, '#f04a35');
  shape(p => { p.moveTo(241,263); p.lineTo(280,263); p.lineTo(276,355); p.lineTo(239,352); p.closePath(); }, '#f04432');
  shape(p => { p.moveTo(579,263); p.lineTo(621,263); p.lineTo(623,354); p.lineTo(581,358); p.closePath(); }, '#f04432');
  line(p => { p.moveTo(252,354); p.lineTo(247,373); p.moveTo(607,356); p.lineTo(613,373); }, '#542321', 6);

  // Lamp
  line(p => { p.moveTo(210,204); p.lineTo(210,354); }, '#252c2b', 6);
  shape(p => { p.moveTo(187,176); p.lineTo(229,176); p.lineTo(243,210); p.lineTo(174,210); p.closePath(); }, '#fff8dc', '#d8d1ba', 2);
  shape(p => { p.moveTo(183,176); p.lineTo(228,176); p.quadraticCurveTo(216,202,177,208); p.closePath(); }, '#263638');
  ctx.fillStyle='#303232'; ctx.beginPath(); ctx.ellipse(210,356,16,7,0,0,Math.PI*2); ctx.fill();

  // Side cabinet and books
  shape(p => { p.moveTo(647,255); p.lineTo(722,255); p.lineTo(722,363); p.lineTo(646,363); p.closePath(); }, '#e8f2d7', '#28604c', 4);
  for (const y of [279,315,345]) line(p => { p.moveTo(672,y); p.lineTo(695,y); }, '#3b6f57', 3);
  shape(p => p.rect(653,244,61,7), '#f8f4e7');
  shape(p => p.rect(657,236,57,7), '#e4eee6');
  shape(p => p.rect(650,229,65,7), '#fffdf2');

  // Coffee table top
  ctx.fillStyle='rgba(27,8,7,.2)'; ctx.beginPath(); ctx.ellipse(433,442,144,31,0,0,Math.PI*2); ctx.fill();
  shape(p => { p.ellipse(432,361,178,35,0,0,Math.PI*2); }, '#eef2f1', '#b9bdbb', 4);
  // Books on table
  shape(p => p.rect(357,347,103,10), '#fff8ea', '#a52b28', 2);
  shape(p => p.rect(365,337,93,10), '#fff8ea', '#b33b32', 2);
  shape(p => p.rect(360,327,105,9), '#fff9df', '#8f2925', 2);
  // Table legs
  line(p => { p.moveTo(430,394); p.lineTo(497,454); p.moveTo(451,393); p.lineTo(387,454); }, '#101515', 8);

  ctx.restore();
}

function animate(t) {
  ctx.save();
  room(t);
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
