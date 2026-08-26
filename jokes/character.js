(() => {
const canvas = document.querySelector('#character');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
let gesture = 'neutral';
let gestureStarted = performance.now();

function setGesture(name) {
  gesture = ['neutral', 'speaking', 'happy-speaking', 'phone', 'happy', 'laughing', 'shocked', 'angry'].includes(name) ? name : 'neutral';
  gestureStarted = performance.now();
  document.querySelectorAll('[data-gesture]').forEach(b => b.classList.toggle('active', b.dataset.gesture === gesture));
}
window.jokesMan = { setGesture };
document.querySelectorAll('[data-gesture]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.gesture === 'speaking' && window.characterVoices) {
    window.characterVoices.speakMan(undefined, () => setGesture('speaking'), () => setGesture('neutral'));
  } else setGesture(b.dataset.gesture);
}));

const path = (commands, fill, stroke = '#111', width = 5) => {
  ctx.beginPath();
  commands(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
};

const ellipse = (x, y, rx, ry, fill, stroke = '#111', width = 5) => {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
};

function drawCharacter(time) {
  const bob = Math.sin(time * 0.0022) * 2;
  const blinkCycle = time % 4100;
  const naturalBlink = blinkCycle > 3880 ? Math.max(.08, Math.abs(blinkCycle - 3990) / 110) : 1;
  const pulse = Math.sin((time - gestureStarted) * .012);
  const speechPhase = Math.floor((time - gestureStarted) / 115) % 4;
  const isHappy = gesture === 'happy' || gesture === 'happy-speaking';
  const isTalking = gesture === 'speaking' || gesture === 'happy-speaking';
  const blink = gesture === 'laughing' ? .18 : isHappy ? .42 : gesture === 'angry' ? .58 : naturalBlink;
  const eyeScale = gesture === 'shocked' ? 1.22 : 1;
  const hairLift = gesture === 'shocked' ? -7 - Math.max(0,pulse) * 2 : gesture === 'angry' ? 2 : gesture === 'laughing' || isHappy ? pulse * 1.5 : isTalking ? pulse * .7 : 0;

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(0, bob);

  // Ground shadow
  ellipse(280, 574, 120, 18, 'rgba(25,25,25,.18)', null);

  // Back arm
  path(p => { p.moveTo(195,300); p.bezierCurveTo(152,321,151,352,188,358); p.bezierCurveTo(205,356,208,338,197,327); }, '#efaa94');

  // Legs and shoes
  path(p => { p.moveTo(201,402); p.lineTo(264,403); p.lineTo(260,549); p.lineTo(222,549); p.closePath(); }, '#080808');
  path(p => { p.moveTo(255,402); p.lineTo(317,397); p.lineTo(354,548); p.lineTo(317,551); p.lineTo(260,463); p.closePath(); }, '#080808');
  path(p => { p.moveTo(218,539); p.bezierCurveTo(206,544,204,568,218,571); p.lineTo(248,570); p.bezierCurveTo(257,565,250,542,242,539); p.closePath(); }, '#050505');
  path(p => { p.moveTo(332,536); p.bezierCurveTo(345,526,361,531,364,543); p.lineTo(364,565); p.lineTo(321,565); p.bezierCurveTo(316,555,319,543,332,536); p.closePath(); }, '#050505');

  // Torso/shirt
  path(p => { p.moveTo(199,283); p.quadraticCurveTo(275,263,329,285); p.lineTo(344,414); p.quadraticCurveTo(271,444,185,411); p.closePath(); }, '#ffd54f');
  path(p => { p.moveTo(203,283); p.lineTo(253,315); p.lineTo(273,292); p.lineTo(297,315); p.lineTo(326,284); }, null, '#111', 4);
  path(p => { p.moveTo(272,294); p.lineTo(292,423); }, null, '#111', 4);
  path(p => { p.moveTo(190,333); p.quadraticCurveTo(252,346,335,337); }, null, '#111', 4);

  // Belt
  path(p => { p.moveTo(187,401); p.quadraticCurveTo(262,430,341,405); p.lineTo(345,424); p.quadraticCurveTo(261,449,184,419); p.closePath(); }, '#5b2d13', '#111', 5);
  ctx.save(); ctx.translate(321,414); ctx.rotate(-.14);
  path(p => { p.rect(-14,-11,28,22); }, '#d79b00', '#111', 4);
  ctx.restore();

  // Phone pose: both hands meet around a screen held at chest height.
  if (gesture === 'phone') {
    path(p => { p.moveTo(321,288); p.bezierCurveTo(342,297,344,318,322,340); p.lineTo(302,326); p.bezierCurveTo(316,313,309,305,301,300); p.closePath(); }, '#efaa94', '#111', 5);
    path(p => { p.moveTo(201,291); p.bezierCurveTo(215,302,230,320,260,333); p.lineTo(273,315); p.bezierCurveTo(245,298,229,283,216,277); p.closePath(); }, '#efaa94', '#111', 5);
    ellipse(301,332,15,13,'#efaa94','#111',3);
    ellipse(270,326,15,13,'#efaa94','#111',3);
    ctx.save(); ctx.translate(286,325); ctx.rotate(-.08);
    path(p => { p.roundRect(-13,-26,26,54,5); }, '#171b1d','#090b0c',4);
    path(p => { p.roundRect(-9,-20,18,37,2); }, '#45a2b3',null);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-6,-15,12,2); ctx.fillRect(-6,-9,9,2); ctx.fillRect(-6,-3,11,2);
    ellipse(0,22,2.5,2.5,'#89989a',null);
    ctx.restore();
  } else {
    path(p => { p.moveTo(324,286); p.bezierCurveTo(354,301,365,344,344,374); p.lineTo(321,352); p.bezierCurveTo(336,330,327,313,312,303); p.closePath(); }, '#efaa94');
    ellipse(329,344,19,15,'#090909','#111',4);
  }

  // Ears
  ellipse(151,197,25,32,'#efaa94','#111',5);
  ellipse(374,202,20,29,'#efaa94','#111',5);
  path(p => { p.moveTo(143,197); p.quadraticCurveTo(154,188,164,201); }, null, '#7b3c32', 3);

  // Head
  path(p => { p.moveTo(158,135); p.bezierCurveTo(176,82,252,68,324,92); p.bezierCurveTo(367,107,378,146,365,204); p.bezierCurveTo(356,246,325,277,278,282); p.bezierCurveTo(222,288,170,263,153,223); p.bezierCurveTo(140,190,145,159,158,135); p.closePath(); }, '#efaa94', '#111', 6);

  // Hair cap and sideburns react with the face.
  ctx.save(); ctx.translate(0, hairLift);
  path(p => { p.moveTo(157,140); p.bezierCurveTo(165,79,220,51,284,55); p.bezierCurveTo(315,56,334,67,347,81); p.bezierCurveTo(342,69,354,65,368,68); p.bezierCurveTo(392,73,402,108,390,128); p.bezierCurveTo(377,150,336,145,302,150); p.bezierCurveTo(248,158,191,159,157,140); p.closePath(); }, '#050505', '#050505', 5);
  path(p => { p.moveTo(160,131); p.bezierCurveTo(137,141,132,170,145,184); p.bezierCurveTo(154,190,164,183,168,176); p.bezierCurveTo(159,164,156,150,160,131); p.closePath(); }, '#050505', '#050505', 3);
  path(p => { p.moveTo(364,139); p.bezierCurveTo(389,144,391,174,375,189); p.lineTo(359,182); p.bezierCurveTo(370,165,369,152,364,139); p.closePath(); }, '#050505', '#050505', 3);
  ctx.restore();

  // Eyes (blink by scaling vertically)
  ctx.save(); ctx.translate(230,177); ctx.scale(eyeScale, blink * eyeScale);
  path(p => { p.bezierCurveTo(-27,-21,27,-24,30,3); p.lineTo(28,19); p.bezierCurveTo(8,26,-22,21,-30,14); p.lineTo(-30,-2); p.bezierCurveTo(-30,-12,-19,-20,0,-20); }, '#fff','#111',5);
  ellipse(8,gesture === 'phone' ? 5 : -1,8,11,'#080808',null); ellipse(11,gesture === 'phone' ? 1 : -5,3,4,'#fff',null); ctx.restore();
  ctx.save(); ctx.translate(322,174); ctx.scale(eyeScale, blink * eyeScale);
  path(p => { p.bezierCurveTo(-24,-19,23,-24,26,2); p.lineTo(25,15); p.bezierCurveTo(8,23,-19,22,-25,15); p.lineTo(-25,-1); p.bezierCurveTo(-25,-12,-16,-18,0,-19); }, '#fff','#111',4);
  ellipse(12,gesture === 'phone' ? 4 : -2,7,10,'#080808',null); ellipse(14,gesture === 'phone' ? 0 : -6,2.5,3.5,'#fff',null); ctx.restore();

  // Eyebrows: lifted for shock, arched for laughter, sharply lowered for anger.
  const browY = gesture === 'shocked' ? -14 : gesture === 'laughing' || isHappy ? 3 : isTalking ? pulse * 2 : 0;
  if (gesture === 'angry') {
    path(p => { p.moveTo(201,144); p.lineTo(253,158); p.moveTo(295,157); p.lineTo(344,143); }, null, '#120d0a', 8);
  } else {
    path(p => { p.moveTo(203,151+browY); p.quadraticCurveTo(229,136+browY,255,150+browY); p.moveTo(294,149+browY); p.quadraticCurveTo(319,135+browY,344,148+browY); }, null, '#24150f', 7);
  }

  // Nose
  path(p => { p.moveTo(276,196); p.bezierCurveTo(294,184,312,195,309,208); p.bezierCurveTo(307,218,294,221,284,217); }, null, '#111', 4);

  // Bandage
  ctx.save(); ctx.translate(192,235); ctx.rotate(-.75);
  path(p => { p.roundRect(-11,-28,22,56,9); }, '#d7b66d','#111',3);
  path(p => { p.moveTo(-10,-8); p.lineTo(10,-8); p.moveTo(-10,8); p.lineTo(10,8); }, null, '#705e38',2);
  ctx.restore();

  // Moustache
  path(p => { p.moveTo(274,220); p.bezierCurveTo(252,215,233,225,215,243); p.bezierCurveTo(232,239,247,244,266,236); p.bezierCurveTo(270,234,274,229,278,224); p.closePath(); }, '#080808','#080808',2);
  path(p => { p.moveTo(278,221); p.bezierCurveTo(294,213,321,220,340,239); p.bezierCurveTo(320,236,307,244,288,235); p.bezierCurveTo(283,232,280,227,278,221); p.closePath(); }, '#080808','#080808',2);

  // Mouth changes together with the eyes and brows.
  if (isTalking) {
    if (speechPhase === 0) {
      path(p => { p.moveTo(260,249); p.quadraticCurveTo(280,240,301,249); p.quadraticCurveTo(281,257,260,249); p.closePath(); }, '#61201d', '#111', 3);
    } else if (speechPhase === 1) {
      ellipse(280,253,12,17,'#591d1b','#111',3);
    } else if (speechPhase === 2) {
      path(p => { p.moveTo(255,247); p.quadraticCurveTo(280,260,306,247); p.quadraticCurveTo(301,272,280,273); p.quadraticCurveTo(260,270,255,247); p.closePath(); }, '#591d1b','#111',3);
      path(p => { p.moveTo(261,250); p.quadraticCurveTo(280,258,300,250); p.lineTo(298,257); p.quadraticCurveTo(280,263,263,256); p.closePath(); }, '#fff',null);
    } else {
      path(p => { p.moveTo(263,252); p.quadraticCurveTo(280,259,297,251); }, null, '#4e1d18', 4);
    }
  } else if (gesture === 'laughing') {
    path(p => { p.moveTo(251,244); p.quadraticCurveTo(278,270,310,244); p.quadraticCurveTo(306,286,279,287); p.quadraticCurveTo(253,283,251,244); p.closePath(); }, '#541d1c', '#111', 4);
    path(p => { p.moveTo(258,249); p.quadraticCurveTo(279,260,303,248); p.lineTo(300,258); p.quadraticCurveTo(280,267,261,256); p.closePath(); }, '#fff', null);
  } else if (isHappy) {
    path(p => { p.moveTo(253,248); p.quadraticCurveTo(280,270,307,247); p.quadraticCurveTo(301,276,280,278); p.quadraticCurveTo(259,275,253,248); p.closePath(); }, '#681f1d','#111',3);
    path(p => { p.moveTo(260,251); p.quadraticCurveTo(280,261,300,250); p.quadraticCurveTo(281,267,262,257); p.closePath(); }, '#fff',null);
  } else if (gesture === 'shocked') {
    ellipse(280,257,15,22,'#521b1b','#111',4); ellipse(280,266,9,6,'#d55c58',null);
  } else if (gesture === 'angry') {
    path(p => { p.moveTo(252,264); p.quadraticCurveTo(279,242,309,263); }, null, '#4e1d18', 5);
  } else {
    path(p => { p.moveTo(269,245); p.quadraticCurveTo(281,253,292,245); }, null, '#5d241f', 3);
    path(p => { p.moveTo(270,246); p.lineTo(274,262); p.lineTo(285,258); p.lineTo(293,262); p.lineTo(291,246); p.closePath(); }, '#fff','#111',3);
  }

  // Shirt buttons and tiny wrist/watch detail
  ellipse(283,332,3,3,'#6f5515',null); ellipse(288,365,3,3,'#6f5515',null);
  ctx.restore();
}

function frame(time) { drawCharacter(time); requestAnimationFrame(frame); }
requestAnimationFrame(frame);

// Keep the canvas crisp while its CSS size changes.
new ResizeObserver(() => {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const cssWidth = canvas.getBoundingClientRect().width;
  canvas.style.height = `${cssWidth * H / W}px`;
}).observe(canvas);
})();
