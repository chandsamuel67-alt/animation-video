(() => {
const canvas = document.querySelector('#woman');
const ctx = canvas.getContext('2d');
let gesture = 'neutral';
let gestureStarted = performance.now();

function setGesture(name) {
  gesture = ['neutral', 'speaking', 'happy-speaking', 'happy', 'laughing', 'shocked', 'angry'].includes(name) ? name : 'neutral';
  gestureStarted = performance.now();
  document.querySelectorAll('[data-gesture]').forEach(b => b.classList.toggle('active', b.dataset.gesture === gesture));
}
window.jokesWoman = { setGesture };
document.querySelectorAll('[data-gesture]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.gesture === 'speaking' && window.characterVoices) {
    window.characterVoices.speakWoman(undefined, () => setGesture('speaking'), () => setGesture('neutral'));
  } else setGesture(b.dataset.gesture);
}));

function shape(draw, fill, stroke = null, width = 3) {
  ctx.beginPath(); draw(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
}

function oval(x, y, rx, ry, fill, rotation = 0, stroke = null, width = 3) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}

function line(draw, color = '#432615', width = 2) {
  shape(draw, null, color, width);
}

function drawWoman(t) {
  const bob = Math.sin(t * 0.002) * 1.6;
  const cycle = t % 4300;
  const naturalBlink = cycle > 4100 ? Math.max(.08, Math.abs(cycle - 4200) / 100) : 1;
  const pulse = Math.sin((t - gestureStarted) * .012);
  const speechPhase = Math.floor((t - gestureStarted) / 115) % 4;
  const isHappy = gesture === 'happy' || gesture === 'happy-speaking';
  const isTalking = gesture === 'speaking' || gesture === 'happy-speaking';
  const blink = gesture === 'laughing' ? .16 : isHappy ? .4 : gesture === 'angry' ? .56 : naturalBlink;
  const eyeScale = gesture === 'shocked' ? 1.35 : 1;
  const hairLift = gesture === 'shocked' ? -7-Math.max(0,pulse)*2 : gesture === 'angry' ? 2 : gesture === 'laughing' || isHappy ? pulse : isTalking ? pulse*.6 : 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save(); ctx.translate(0, bob);

  oval(221, 523, 111, 11, 'rgba(25,25,25,.3)');

  // Feet
  shape(p => { p.moveTo(178,496); p.lineTo(177,516); p.quadraticCurveTo(163,519,163,524); p.lineTo(197,524); p.lineTo(195,496); p.closePath(); }, '#df8157');
  shape(p => { p.moveTo(244,496); p.lineTo(244,518); p.quadraticCurveTo(234,520,234,524); p.lineTo(266,524); p.quadraticCurveTo(267,519,255,516,255,496); p.closePath(); }, '#df8157');

  // Back drape of sari
  shape(p => { p.moveTo(242,284); p.bezierCurveTo(288,293,323,334,320,380); p.bezierCurveTo(319,421,327,455,337,476); p.quadraticCurveTo(312,493,283,498); p.lineTo(259,397); p.closePath(); }, '#e3d5bc');
  line(p => { p.moveTo(278,316); p.bezierCurveTo(299,352,298,431,311,481); }, '#cbb99d', 2);

  // Main dress
  shape(p => { p.moveTo(194,278); p.quadraticCurveTo(228,268,254,286); p.bezierCurveTo(261,354,269,431,274,505); p.quadraticCurveTo(221,512,170,505); p.bezierCurveTo(171,431,178,344,194,278); p.closePath(); }, '#eee4d1');
  shape(p => { p.moveTo(172,424); p.bezierCurveTo(211,422,239,398,263,372); p.lineTo(274,505); p.quadraticCurveTo(221,511,170,505); p.closePath(); }, '#ded0b7');

  // Left arm
  shape(p => { p.moveTo(192,286); p.bezierCurveTo(181,290,174,309,168,334); p.lineTo(143,397); p.lineTo(158,405); p.bezierCurveTo(180,367,193,329,202,294); p.closePath(); }, '#df8157');
  shape(p => { p.moveTo(142,395); p.lineTo(132,407); p.lineTo(137,410); p.lineTo(135,416); p.lineTo(141,417); p.lineTo(144,422); p.lineTo(149,418); p.lineTo(154,419); p.lineTo(161,404); p.closePath(); }, '#df8157');
  line(p => { p.moveTo(137,402); p.lineTo(157,410); }, '#f0b36f', 4);

  // Right arm and hand
  shape(p => { p.moveTo(253,291); p.bezierCurveTo(275,299,287,325,294,352); p.lineTo(266,380); p.lineTo(250,367); p.lineTo(272,346); p.bezierCurveTo(265,329,255,315,244,309); p.closePath(); }, '#f4ecdc');
  shape(p => { p.moveTo(264,377); p.lineTo(276,389); p.lineTo(269,395); p.lineTo(267,403); p.lineTo(259,400); p.lineTo(252,403); p.lineTo(244,394); p.lineTo(250,380); p.closePath(); }, '#df8157');
  line(p => { p.moveTo(248,383); p.lineTo(269,396); }, '#f0b36f', 4);

  // Neck
  shape(p => { p.moveTo(203,256); p.lineTo(202,289); p.quadraticCurveTo(222,309,239,288); p.lineTo(238,253); p.closePath(); }, '#df8157');

  // Hair behind the head and braid
  ctx.save(); ctx.translate(0,hairLift);
  shape(p => { p.moveTo(194,237); p.bezierCurveTo(196,279,238,300,273,275); p.bezierCurveTo(293,261,291,229,279,213); p.closePath(); }, '#3a2518', '#2b190f', 3);
  shape(p => { p.moveTo(270,258); p.bezierCurveTo(289,275,278,297,263,305); p.bezierCurveTo(286,319,270,341,253,345); p.bezierCurveTo(275,359,256,380,242,382); p.bezierCurveTo(257,401,241,421,227,431); p.bezierCurveTo(213,411,214,389,230,373); p.bezierCurveTo(214,358,223,338,242,333); p.bezierCurveTo(225,317,235,296,252,291); p.bezierCurveTo(238,276,250,259,270,258); p.closePath(); }, '#3b2719', '#26160e', 4);
  line(p => { p.moveTo(229,374); p.quadraticCurveTo(244,383,253,382); }, '#1d110b', 2);
  ctx.restore();

  // Face
  shape(p => { p.moveTo(119,129); p.bezierCurveTo(125,71,167,48,218,51); p.bezierCurveTo(278,52,317,91,315,153); p.lineTo(312,190); p.bezierCurveTo(303,243,269,275,219,278); p.bezierCurveTo(164,278,124,247,118,197); p.closePath(); }, '#df8157', null);
  oval(319,183,22,17,'#d87550',-.65);
  oval(322,183,8,6,'#b95e41',-.65);

  // Hair cap with center part reacts to each expression.
  ctx.save(); ctx.translate(0,hairLift);
  shape(p => { p.moveTo(119,174); p.bezierCurveTo(111,116,128,75,171,58); p.bezierCurveTo(193,49,215,50,232,57); p.bezierCurveTo(222,89,203,124,172,145); p.bezierCurveTo(153,160,135,171,119,174); p.closePath(); }, '#3a2518', '#2b190f', 3);
  shape(p => { p.moveTo(232,57); p.bezierCurveTo(279,48,311,77,324,113); p.bezierCurveTo(331,133,330,157,324,174); p.bezierCurveTo(285,164,248,138,225,103); p.bezierCurveTo(224,87,225,70,232,57); p.closePath(); }, '#3a2518', '#2b190f', 3);
  line(p => { p.moveTo(124,91); p.quadraticCurveTo(174,87,224,104); p.quadraticCurveTo(272,84,321,96); }, '#f4b46f', 3);
  oval(225,105,7,7,'#f3b46e');
  for (const x of [142,171,197,252,278,307]) {
    line(p => { p.moveTo(x,94 + Math.abs(x-225)*.018); p.quadraticCurveTo(x-2,101,x-1,106); }, '#f4b46f', 5);
  }
  line(p => { p.moveTo(121,137); p.bezierCurveTo(159,132,189,116,207,96); p.moveTo(120,158); p.bezierCurveTo(164,152,194,129,215,105); }, '#24150d', 2);
  line(p => { p.moveTo(239,100); p.bezierCurveTo(256,127,282,145,316,157); p.moveTo(248,91); p.bezierCurveTo(270,118,292,129,319,138); }, '#24150d', 2);
  ctx.restore();

  // Brows and blinking eyes
  if (gesture === 'angry') {
    line(p => { p.moveTo(158,160); p.lineTo(183,171); p.moveTo(247,171); p.lineTo(272,160); }, '#58331e', 7);
  } else {
    const by = gesture === 'shocked' ? -13 : gesture === 'laughing' || isHappy ? 3 : isTalking ? pulse*2 : 0;
    oval(174,168+by,12,5,'#58331e',-.35); oval(261,168+by,12,5,'#58331e',.35);
  }
  ctx.save(); ctx.translate(168,190); ctx.scale(eyeScale,blink*eyeScale); oval(0,0,4,8,'#4a2919'); ctx.restore();
  ctx.save(); ctx.translate(258,190); ctx.scale(eyeScale,blink*eyeScale); oval(0,0,4,8,'#4a2919'); ctx.restore();
  oval(216,161,5,8,'#a44629');

  // Cheeks, nose, expression mouth
  oval(156,216,21,15,'#d4685a'); oval(279,211,21,15,'#d4685a');
  line(p => { p.moveTo(194,208); p.quadraticCurveTo(194,218,207,216); }, '#b65f40', 2);
  if (isTalking) {
    if (speechPhase === 0) {
      shape(p => { p.moveTo(201,239); p.quadraticCurveTo(217,232,234,239); p.quadraticCurveTo(218,247,201,239); p.closePath(); }, '#712c28', '#9f4f36', 2);
    } else if (speechPhase === 1) {
      oval(217,242,9,14,'#712c28',0,'#9f4f36',2);
    } else if (speechPhase === 2) {
      shape(p => { p.moveTo(197,237); p.quadraticCurveTo(217,250,238,236); p.quadraticCurveTo(234,259,217,261); p.quadraticCurveTo(201,258,197,237); p.closePath(); }, '#712c28','#9f4f36',2);
      shape(p => { p.moveTo(202,241); p.quadraticCurveTo(217,248,233,240); p.lineTo(231,246); p.quadraticCurveTo(217,251,204,246); p.closePath(); }, '#fff6e9');
    } else {
      line(p => { p.moveTo(204,242); p.quadraticCurveTo(217,248,231,241); }, '#8c412f', 3);
    }
  } else if (gesture === 'laughing') {
    shape(p => { p.moveTo(188,234); p.quadraticCurveTo(217,260,247,231); p.quadraticCurveTo(241,271,216,273); p.quadraticCurveTo(193,268,188,234); p.closePath(); }, '#722b27', '#9f4f36', 2);
    shape(p => { p.moveTo(195,240); p.quadraticCurveTo(217,251,240,237); p.quadraticCurveTo(236,248,217,254,198,246); p.closePath(); }, '#fff6e9');
  } else if (isHappy) {
    shape(p => { p.moveTo(195,237); p.quadraticCurveTo(217,260,241,235); p.quadraticCurveTo(237,265,217,267); p.quadraticCurveTo(199,264,195,237); p.closePath(); }, '#722b27','#9f4f36',2);
    shape(p => { p.moveTo(201,241); p.quadraticCurveTo(217,251,235,239); p.quadraticCurveTo(218,256,203,247); p.closePath(); }, '#fff6e9');
  } else if (gesture === 'shocked') {
    oval(217,244,12,17,'#712c28',0,'#9f4f36',2);
  } else if (gesture === 'angry') {
    line(p => { p.moveTo(192,253); p.quadraticCurveTo(217,231,243,252); }, '#8c412f', 4);
  } else {
    line(p => { p.moveTo(190,239); p.quadraticCurveTo(221,251,243,232); }, '#9f4f36', 1.5);
    line(p => { p.moveTo(207,246); p.quadraticCurveTo(228,247,241,235); }, '#9f4f36', 1);
  }

  // Necklace and pendant
  line(p => { p.moveTo(203,286); p.quadraticCurveTo(220,305,239,287); }, '#f2b46e', 3);
  for (let a = 0; a < 6; a++) line(p => { const x=208+a*5; p.moveTo(x,290); p.lineTo(x+1,297); }, '#f2b46e', 2);
  oval(221,322,5,9,'#f2b46e');

  // Earrings
  for (const side of [-1,1]) {
    const x = side < 0 ? 132 : 319;
    shape(p => { p.moveTo(x,210); p.quadraticCurveTo(x+side*9,219,x,229); p.quadraticCurveTo(x-side*8,237,x,244); p.quadraticCurveTo(x+side*10,251,x+side*2,260); }, null, '#f3b46e', 6);
  }

  ctx.restore();
}

function animate(t) { drawWoman(t); requestAnimationFrame(animate); }
requestAnimationFrame(animate);
})();
