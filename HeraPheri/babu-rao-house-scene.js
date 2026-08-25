// Babu Rao's outdoor home environment, drawn entirely with Canvas 2D.
document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#9ddcff";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const startButton = document.createElement("button");
startButton.textContent = "▶ Start Scene";
startButton.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:3;padding:11px 22px;border:3px solid #17212d;border-radius:999px;background:#ffd54a;color:#17212d;font:700 16px system-ui,sans-serif;box-shadow:0 4px 0 #17212d;cursor:pointer";
document.body.appendChild(startButton);

let sceneStarted = false;
let isBabuSinging = false;
let isBabuTalkingSneaky = false;
let isBabuShouting = false;
let singingUtterance = null;
let sneakyUtterance = null;
let painUtterance = null;
let currentSceneTime = 0;
let stingStartSceneTime = null;
let journeyStartSceneTime = null;
let cabinDialogueStarted = false;
let cabinAction = "waiting";
let cabinActionStartedAt = 0;
let cabinSpeaker = null;
let cabinVisibleText = "";
let cabinEscapeStartedAt = null;
const sneakyDialogue = "शहद मेरे रोमांटिक जीवन को बेहतर बनाएगा।";

function chooseHindiVoice() {
  const voices = speechSynthesis.getVoices();
  const hindi = voices.filter((voice) => voice.lang.toLowerCase().startsWith("hi"));
  return hindi.find((voice) => /male|madhur|hemant|ravi|prabhat|manohar/i.test(voice.name))
    || hindi[0]
    || voices.find((voice) => /male|madhur|hemant|ravi|prabhat|manohar/i.test(voice.name))
    || null;
}

function singBabuRaoSong() {
  if (!("speechSynthesis" in window)) return;
  const voice = chooseHindiVoice();
  const utterance = new SpeechSynthesisUtterance(
    "जब तक रहेगा समोसे में आलू, तेरा रहूँगा ओ मेरी शालू!"
  );
  utterance.lang = "hi-IN";
  utterance.voice = voice;
  utterance.pitch = .58;
  utterance.rate = .72;
  utterance.volume = 1;
  singingUtterance = utterance;
  utterance.onstart = () => { isBabuSinging = true; };
  utterance.onend = utterance.onerror = () => {
    if (singingUtterance !== utterance) return;
    singingUtterance = null;
    isBabuSinging = false;
  };
  speechSynthesis.speak(utterance);
}

function speakSneakyThought() {
  if (!("speechSynthesis" in window)) return;
  // One uninterrupted sentence: no filler or ellipsis for the voice to pause on.
  const utterance = new SpeechSynthesisUtterance(sneakyDialogue);
  utterance.lang = "hi-IN";
  utterance.voice = chooseHindiVoice();
  utterance.pitch = .5;
  utterance.rate = .76;
  utterance.volume = .72;
  sneakyUtterance = utterance;
  utterance.onstart = () => { isBabuTalkingSneaky = true; };
  utterance.onend = utterance.onerror = () => {
    if (sneakyUtterance !== utterance) return;
    sneakyUtterance = null;
    isBabuTalkingSneaky = false;
    stingStartSceneTime = currentSceneTime + .45;
    window.setTimeout(speakPainShout, 1550);
  };
  speechSynthesis.speak(utterance);
}

function speakPainShout() {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance("ओऽ! तेरी माँ की मधुमक्खी!");
  utterance.lang = "hi-IN";
  utterance.voice = chooseHindiVoice();
  utterance.pitch = .52;
  utterance.rate = 1.08;
  utterance.volume = 1;
  painUtterance = utterance;
  utterance.onstart = () => { isBabuShouting = true; };
  utterance.onend = utterance.onerror = () => {
    if (painUtterance !== utterance) return;
    painUtterance = null;
    isBabuShouting = false;
    journeyStartSceneTime = currentSceneTime + .65;
  };
  speechSynthesis.speak(utterance);
}

function setCabinAction(action) {
  cabinAction = action;
  cabinActionStartedAt = currentSceneTime;
}

function speakCabinLine(text, speaker, tone, onDone) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "hi-IN";
  utterance.voice = chooseHindiVoice();
  utterance.pitch = tone.pitch;
  utterance.rate = tone.rate;
  utterance.volume = tone.volume ?? 1;
  cabinSpeaker = speaker;
  cabinVisibleText = text;
  utterance.onend = utterance.onerror = () => {
    cabinSpeaker = null;
    cabinVisibleText = "";
    onDone?.();
  };
  speechSynthesis.speak(utterance);
}

function startCabinConversation() {
  if (cabinDialogueStarted) return;
  cabinDialogueStarted = true;
  setCabinAction("babu_plea");
  speakCabinLine(
    "डॉक्टर साहब! जल्दी कुछ कीजिए! मधुमक्खी ने मेरे प्राइवेट पार्ट पर डंक मार दिया है। बहुत दर्द हो रहा है!",
    "babu",
    { pitch: .48, rate: .94, volume: 1 },
    () => {
      setCabinAction("checking");
      window.setTimeout(() => {
        setCabinAction("doctor_advice");
        speakCabinLine(
          "घबराइए मत। दवा देता हूँ, दर्द भी चला जाएगा और सूजन भी उतर जाएगी।",
          "doctor",
          { pitch: .82, rate: .82, volume: .95 },
          () => window.setTimeout(() => {
            setCabinAction("babu_denies");
            speakCabinLine(
              "नहीं-नहीं डॉक्टर साहब!",
              "babu",
              { pitch: .52, rate: 1.08, volume: 1 },
              () => window.setTimeout(() => {
                setCabinAction("doctor_why");
                speakCabinLine(
                  "क्यों?",
                  "doctor",
                  { pitch: .88, rate: .72, volume: .95 },
                  () => window.setTimeout(() => {
                    setCabinAction("babu_punchline");
                    speakCabinLine(
                      "दर्द आप ठीक कर दीजिए... सूजन जैसी है वैसी ही रहने दीजिए!",
                      "babu",
                      { pitch: .5, rate: 1.02, volume: 1 },
                      () => {
                        // Let the doctor register the punchline before collapsing.
                        setCabinAction("doctor_shocked");
                        window.setTimeout(() => {
                          setCabinAction("doctor_faint");
                          window.setTimeout(() => {
                            speakCabinLine(
                              "मर गया क्या?",
                              "babu",
                              { pitch: .46, rate: .88, volume: .92 },
                              () => { cabinEscapeStartedAt = currentSceneTime; }
                            );
                          }, 1350);
                        }, 650);
                      }
                    );
                  }, 180)
                );
              }, 220)
            );
          }, 260)
        );
      }, 2100);
    }
  );
}

const W = 1200;
const H = 700;
const TAU = Math.PI * 2;

function shape(context, fill, stroke = null, width = 5) {
  context.fillStyle = fill;
  context.fill();
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = width;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.stroke();
  }
}

function oval(context, x, y, rx, ry, fill, stroke = null, width = 5, rotation = 0) {
  context.beginPath();
  context.ellipse(x, y, rx, ry, rotation, 0, TAU);
  shape(context, fill, stroke, width);
}

function line(context, width = 5, color = "#263d31") {
  context.strokeStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke();
}

function cloud(context, x, y, s) {
  context.fillStyle = "rgba(255,255,255,.78)";
  context.beginPath();
  context.arc(x, y, 29 * s, Math.PI, 0);
  context.arc(x + 37 * s, y - 20 * s, 39 * s, Math.PI, 0);
  context.arc(x + 82 * s, y, 30 * s, Math.PI, 0);
  context.lineTo(x + 112 * s, y + 24 * s);
  context.lineTo(x - 29 * s, y + 24 * s);
  context.closePath();
  context.fill();
}

function leafyPlant(context, x, y, s, flip = 1, sway = 0) {
  context.save();
  context.translate(x, y);
  context.scale(flip * s, s);
  context.rotate(sway * flip);
  context.beginPath(); context.moveTo(0, 38); context.quadraticCurveTo(5, -5, 16, -46); line(context, 3, "#287b38");
  for (let i = 0; i < 5; i++) {
    const py = 24 - i * 15;
    oval(context, -10, py, 18, 7, i % 2 ? "#3fae4e" : "#268d3d", "#176f30", 2, -.45);
    oval(context, 17, py - 7, 18, 7, i % 2 ? "#278d3e" : "#46b957", "#176f30", 2, .45);
  }
  context.restore();
}

function drawBee(context, x, y, s, direction = 1, time = 0) {
  context.save();
  context.translate(x, y);
  context.scale(direction * s, s);
  oval(context, 0, 0, 22, 16, "#ffc928", "#32220e", 4);
  context.save();
  context.beginPath(); context.rect(-17, -16, 35, 32); context.clip();
  context.fillStyle = "#2b251b";
  context.fillRect(-9, -20, 7, 40); context.fillRect(7, -20, 7, 40);
  context.restore();
  oval(context, 20, -2, 11, 11, "#f5a926", "#32220e", 3);
  const flap = Math.sin(time * 24) * .42;
  oval(context, -7, -17, 15, 9, "rgba(219,246,255,.86)", "#7db5c3", 2, -.45 + flap);
  oval(context, 8, -18, 15, 9, "rgba(219,246,255,.86)", "#7db5c3", 2, .45 - flap);
  oval(context, 23, -5, 2.5, 3, "#171717");
  context.beginPath(); context.moveTo(25, 5); context.quadraticCurveTo(30, 9, 34, 4); line(context, 2, "#4d2817");
  context.beginPath(); context.moveTo(24, -13); context.quadraticCurveTo(29, -24, 36, -22); line(context, 2, "#4d2817");
  context.restore();
}

function drawParkedCycle(context, x, y, scale = 1, pedalAngle = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(-0.035);
  context.scale(scale, scale);

  const rearX = -118;
  const frontX = 118;
  const wheelY = 0;
  const radius = 66;

  // Soft contact shadow.
  context.beginPath(); context.ellipse(0, 67, 195, 10, 0, 0, TAU); context.fillStyle = "rgba(35,48,38,.22)"; context.fill();

  // Wheels and spokes.
  for (const wheelX of [rearX, frontX]) {
    oval(context, wheelX, wheelY, radius, radius, "#17212d", "#0b1015", 6);
    oval(context, wheelX, wheelY, radius - 11, radius - 11, "#eef3f2", "#536170", 5);
    context.strokeStyle = "#aeb9bc"; context.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      context.beginPath(); context.moveTo(wheelX, wheelY); context.lineTo(wheelX + Math.cos(a) * (radius - 14), wheelY + Math.sin(a) * (radius - 14)); context.stroke();
    }
    oval(context, wheelX, wheelY, 7, 7, "#77858a", "#151a1d", 3);
  }

  const crankX = -7;
  const crankY = 2;
  const seatX = -62;
  const seatY = -95;
  const handleX = 70;
  const handleY = -94;

  function frame(ax, ay, bx, by) {
    context.beginPath(); context.moveTo(ax, ay); context.lineTo(bx, by); line(context, 12, "#111318");
    context.beginPath(); context.moveTo(ax, ay); context.lineTo(bx, by); line(context, 7, "#e94742");
  }
  frame(rearX, wheelY, crankX, crankY);
  frame(rearX, wheelY, seatX, seatY);
  frame(seatX, seatY, crankX, crankY);
  frame(seatX, seatY, handleX, handleY);
  frame(handleX, handleY, crankX, crankY);
  frame(handleX, handleY, frontX, wheelY);

  // Saddle.
  context.beginPath(); context.moveTo(seatX, seatY); context.lineTo(-72, -128); line(context, 8, "#778489");
  context.beginPath(); context.roundRect(-104, -141, 69, 21, 8); shape(context, "#202c39", "#111318", 5);

  // Fork and curved handlebar.
  frame(handleX, handleY, frontX, wheelY);
  context.beginPath(); context.moveTo(handleX, handleY); context.lineTo(61, -132); line(context, 8, "#808c90");
  context.beginPath(); context.moveTo(61, -132); context.bezierCurveTo(87, -143, 98, -125, 80, -111); line(context, 8, "#e4a324");

  // Crank arms and pedals. The riding pose passes its leg phase here so the
  // bicycle mechanism, feet, knees, and hips all move as one system.
  oval(context, crankX, crankY, 19, 19, "#b8c2c5", "#15191b", 5);
  const crankRadius = 22;
  for (let side = 0; side < 2; side++) {
    const angle = pedalAngle + side * Math.PI;
    const pedalX = crankX + Math.cos(angle) * crankRadius;
    const pedalY = crankY + Math.sin(angle) * crankRadius;
    context.beginPath(); context.moveTo(crankX, crankY); context.lineTo(pedalX, pedalY); line(context, 6, "#20272a");
    context.beginPath(); context.moveTo(pedalX - 14, pedalY); context.lineTo(pedalX + 14, pedalY); line(context, 8, "#30393d");
  }

  context.restore();
}

function drawChimneySmoke(context, time) {
  context.save();
  // Each puff loops independently from the chimney opening.
  for (let i = 0; i < 7; i++) {
    const progress = (time * .19 + i / 7) % 1;
    const rise = progress * 185;
    const drift = progress * 72 + Math.sin(time * 1.4 + i) * 7;
    const size = 12 + progress * 30;
    const alpha = Math.sin(progress * Math.PI) * .48;
    const x = 441 + drift;
    const y = 150 - rise;

    context.globalAlpha = alpha;
    oval(context, x, y, size, size * .7, "#dce4e5");
    oval(context, x - size * .45, y + 3, size * .65, size * .52, "#edf2f2");
    oval(context, x + size * .48, y + 2, size * .72, size * .55, "#cbd7d9");
  }
  context.restore();
}

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const smooth = (value) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

function drawWalkingBabuRao(context, x, groundY, scale, time, walking, expression = "neutral", lookDirection = 0) {
  context.save();
  context.translate(x, groundY);
  context.scale(scale, scale);

  const stride = walking ? Math.sin(time * 5.1) : 0;
  const bounce = walking ? Math.abs(Math.sin(time * 5.1)) * 6 : 0;
  const armSwing = stride * .48;
  const blink = Math.sin(time * 2.1) > .965 ? .16 : 1;
  const happy = expression === "happy";
  const greedy = expression === "greedy";
  const terrified = expression === "terrified";
  const stung = expression === "stung" || expression === "shockPain" || terrified;
  const painSmile = expression === "painSmile";
  context.translate(0, -bounce);

  function limb(px, py, upperAngle, lowerAngle, upperLength, lowerLength, width, endShape = true) {
    context.save();
    context.translate(px, py);
    context.rotate(upperAngle);
    context.beginPath(); context.moveTo(0, 0); context.lineTo(0, upperLength); line(context, width + 7, "#111");
    context.beginPath(); context.moveTo(0, 0); context.lineTo(0, upperLength); line(context, width, "#b87855");
    context.translate(0, upperLength);
    context.rotate(lowerAngle);
    context.beginPath(); context.moveTo(0, 0); context.lineTo(0, lowerLength); line(context, width + 7, "#111");
    context.beginPath(); context.moveTo(0, 0); context.lineTo(0, lowerLength); line(context, width, "#b87855");
    if (endShape) oval(context, 0, lowerLength + 5, width * .65, width * .8, "#b87855", "#111", 5);
    context.restore();
  }

  // Both legs stay behind the dhoti so they emerge naturally below its hem.
  limb(20, -130, stride * .3, Math.max(0, -stride) * .42, 72, 68, 24, false);
  limb(-23, -130, -stride * .3, Math.max(0, stride) * .42, 72, 68, 25, false);

  // Back arm folds eagerly inward for the greedy honey reaction.
  limb(57, -275, stung ? 2.25 : greedy ? .62 : -armSwing, stung ? .28 : greedy ? .55 : -.14, 68, 62, 22);

  // Dhoti and torso.
  context.beginPath();
  context.moveTo(-56, -165); context.lineTo(58, -165); context.lineTo(50, -91);
  context.quadraticCurveTo(26, -82, 5, -98); context.quadraticCurveTo(-18, -81, -50, -92); context.closePath();
  shape(context, "#eeeadd", "#111", 7);
  context.beginPath(); context.moveTo(4, -161); context.lineTo(5, -99); line(context, 4, "#c5c0b4");

  context.beginPath();
  context.moveTo(-63, -287); context.quadraticCurveTo(0, -313, 68, -280); context.lineTo(59, -158);
  context.quadraticCurveTo(0, -143, -58, -161); context.closePath();
  shape(context, "#f8f8f2", "#111", 8);
  context.beginPath(); context.moveTo(-24, -293); context.quadraticCurveTo(-18, -248, 3, -232); context.quadraticCurveTo(30, -247, 35, -292); line(context, 6, "#c8c8c2");

  // Front arm meets the other hand when he imagines taking the honey.
  limb(-55, -275, stung ? -2.25 : greedy ? -.62 : armSwing, stung ? -.28 : greedy ? -.55 : .12, 68, 62, 23);

  // Rounded feet with distinct sandal soles and curved straps.
  function foot(cx, cy, angle) {
    context.save();
    context.translate(cx, cy);
    context.rotate(angle);
    // Thin sandal sole follows the foot instead of forming a large oval.
    context.beginPath();
    context.moveTo(-24, 4);
    context.bezierCurveTo(-11, 1, 12, 1, 31, 5);
    context.bezierCurveTo(35, 8, 31, 13, 24, 14);
    context.lineTo(-19, 13);
    context.bezierCurveTo(-27, 12, -29, 7, -24, 4);
    context.closePath();
    shape(context, "#493026", "#111", 5);

    // Natural heel, arch, forefoot, and rounded toes.
    context.beginPath();
    context.moveTo(-20, 3);
    context.bezierCurveTo(-17, -5, -12, -11, -6, -12);
    context.bezierCurveTo(0, -11, 2, -5, 7, -3);
    context.bezierCurveTo(13, 0, 25, -2, 31, 2);
    context.bezierCurveTo(36, 6, 30, 10, 22, 10);
    context.lineTo(-17, 9);
    context.bezierCurveTo(-24, 9, -25, 6, -20, 3);
    context.closePath();
    shape(context, "#b87855", "#111", 4);

    // Curved sandal strap and small toe divisions.
    context.beginPath(); context.moveTo(-9, 3); context.quadraticCurveTo(5, -12, 20, 3); line(context, 6, "#5b382a");
    context.beginPath();
    context.moveTo(20, 2); context.lineTo(20, 7);
    context.moveTo(25, 2); context.lineTo(25, 7);
    context.moveTo(29, 3); context.lineTo(29, 7);
    line(context, 2, "#754733");
    context.restore();
  }
  foot(-22 + stride * 18, -1, -stride * .06);
  foot(20 - stride * 18, 1, stride * .06);

  // Neck and head.
  context.beginPath(); context.moveTo(-24, -302); context.lineTo(-22, -331); context.lineTo(30, -331); context.lineTo(34, -298); context.closePath(); shape(context, "#b87855", "#111", 6);
  context.save();
  context.translate(0, -392);
  context.rotate(walking ? stride * .018 : stung ? Math.sin(time * 30) * .06 : greedy ? .16 : lookDirection * .07);
  if (greedy) context.translate(8, -2);
  oval(context, -50, 3, 17, 28, "#b87855", "#111", 6);
  oval(context, 51, 3, 17, 28, "#b87855", "#111", 6);
  context.beginPath(); context.moveTo(-46, -70); context.bezierCurveTo(-20, -100, 34, -94, 51, -61); context.bezierCurveTo(68, -28, 57, 43, 22, 68); context.bezierCurveTo(-13, 90, -49, 53, -55, 10); context.bezierCurveTo(-61, -27, -60, -52, -46, -70); context.closePath(); shape(context, "#b87855", "#111", 8);

  // Hair.
  context.beginPath(); context.moveTo(-53, -25); context.bezierCurveTo(-66, -72, -34, -108, 11, -109); context.bezierCurveTo(51, -108, 70, -70, 56, -31); context.bezierCurveTo(30, -47, -8, -52, -53, -25); context.closePath(); shape(context, "#171719", "#111", 7);

  // Eyes and brows brighten into a happy singing expression.
  context.beginPath();
  if (stung || painSmile) {
    context.moveTo(-41, -45); context.lineTo(-3, -33);
    context.moveTo(13, -33); context.lineTo(51, -45);
  } else if (greedy) {
    context.moveTo(-40, -42); context.quadraticCurveTo(-20, -57, -1, -40);
    context.moveTo(13, -40); context.quadraticCurveTo(33, -56, 50, -39);
  } else if (happy) {
    context.moveTo(-39, -34); context.quadraticCurveTo(-20, -49, -2, -34);
    context.moveTo(14, -34); context.quadraticCurveTo(33, -49, 49, -33);
  } else {
    context.moveTo(-39, -31); context.quadraticCurveTo(-19, -43, -2, -27);
    context.moveTo(15, -28); context.quadraticCurveTo(34, -43, 48, -25);
  }
  line(context, 7, "#111");
  context.save(); context.translate(0, -4); context.scale(1, blink);
  oval(context, -22, -6, 13, 16, "#f5eee5", "#111", 4); oval(context, 28, -6, 13, 16, "#f5eee5", "#111", 4);
  const gaze = greedy ? 10 : lookDirection * 8;
  oval(context, -17 + gaze, -4, stung ? 8 : greedy ? 7 : 5, stung ? 12 : greedy ? 10 : 8, "#111");
  oval(context, 33 + gaze, -4, stung ? 8 : greedy ? 7 : 5, stung ? 12 : greedy ? 10 : 8, "#111"); context.restore();
  context.strokeStyle = "#c6a05c"; context.lineWidth = 6; context.beginPath(); context.roundRect(-43, -29, 42, 39, 13); context.roundRect(8, -29, 42, 39, 13); context.moveTo(-1, -13); context.lineTo(8, -13); context.stroke();
  // The greedy pose uses a projecting profile nose aimed at the hive.
  context.beginPath();
  if (greedy) {
    context.moveTo(45, -1);
    context.quadraticCurveTo(67, 10, 48, 22);
    context.lineTo(39, 20);
  } else {
    context.moveTo(1, 1); context.quadraticCurveTo(-4, 20, 9, 22);
  }
  line(context, 4, "#111");
  const mouthIsTalking = (isBabuSinging || isBabuTalkingSneaky || cabinSpeaker === "babu") && speechSynthesis.speaking && Math.sin(time * 14) > -.2;
  if (stung && cabinSpeaker !== "babu") {
    context.beginPath(); context.ellipse(10, 46, 17, 22, 0, 0, TAU); shape(context, "#5a2020", "#111", 6);
  } else if (mouthIsTalking) {
    context.beginPath(); context.ellipse(9, 45, 18, 14, 0, 0, TAU); shape(context, "#5a2020", "#111", 5);
    context.beginPath(); context.moveTo(-2, 50); context.quadraticCurveTo(9, 42, 20, 50); line(context, 4, "#e77b78");
  } else if (painSmile) {
    context.beginPath(); context.moveTo(-10, 39); context.quadraticCurveTo(10, 63, 34, 38); line(context, 7, "#111");
    context.beginPath(); context.moveTo(-5, 42); context.lineTo(1, 48); line(context, 3, "#d73c43");
  } else if (greedy) {
    context.beginPath(); context.moveTo(-9, 38); context.quadraticCurveTo(10, 62, 34, 36); context.quadraticCurveTo(12, 73, -9, 38); context.closePath(); shape(context, "#7a2928", "#111", 5);
    context.beginPath(); context.moveTo(3, 57); context.quadraticCurveTo(14, 50, 26, 57); line(context, 4, "#ed8580");
  } else if (happy) {
    context.beginPath(); context.moveTo(-9, 39); context.quadraticCurveTo(10, 59, 31, 37); line(context, 6, "#111");
  } else {
    context.beginPath(); context.ellipse(9, 44, 13, 9, 0, 0, TAU); shape(context, "#5a2020", "#111", 5);
  }

  // Glasses chain sways with each step.
  const chainSwing = walking ? stride * 9 : 0;
  context.beginPath(); context.moveTo(-44, -8); context.quadraticCurveTo(-57 + chainSwing, 45, -31, 80); context.moveTo(50, -8); context.quadraticCurveTo(62 + chainSwing, 45, 39, 80); line(context, 4, "#c6a05c");
  context.restore();

  context.restore();
}

function drawMusicNotes(context, babuX, groundY, time) {
  if (!isBabuSinging) return;
  context.save();
  context.font = "700 30px Georgia, serif";
  context.textAlign = "center";
  const notes = ["♪", "♫", "♪"];
  for (let i = 0; i < notes.length; i++) {
    const rise = (time * 42 + i * 48) % 135;
    context.globalAlpha = 1 - rise / 155;
    context.fillStyle = i % 2 ? "#d63763" : "#365ecb";
    context.fillText(notes[i], babuX - 70 + i * 65 + Math.sin(time * 3 + i) * 8, groundY - 210 - rise);
  }
  context.restore();
}

function drawSneakyDialogue(context) {
  if (!isBabuTalkingSneaky) return;
  context.save();
  context.fillStyle = "rgba(255,255,255,.96)";
  context.strokeStyle = "#29343a";
  context.lineWidth = 5;
  context.beginPath();
  context.roundRect(575, 327, 250, 92, 24);
  context.fill(); context.stroke();
  // Thought-bubble dots show that he is muttering privately to himself.
  oval(context, 813, 436, 11, 11, "rgba(255,255,255,.96)", "#29343a", 4);
  oval(context, 830, 458, 6, 6, "rgba(255,255,255,.96)", "#29343a", 3);
  context.fillStyle = "#25292c";
  context.font = "600 17px 'Noto Sans Devanagari', 'Mangal', system-ui, sans-serif";
  context.textAlign = "center";
  context.fillText("शहद मेरे रोमांटिक जीवन को", 700, 362);
  context.fillText("बेहतर बनाएगा।", 700, 392);
  context.restore();
}

function drawStingAttack(context, time, targetX, targetY) {
  if (stingStartSceneTime === null || time < stingStartSceneTime) return false;
  const elapsed = time - stingStartSceneTime;
  const flight = smooth(elapsed / 1.15);
  const startX = 900;
  const startY = 310;
  const beeX = startX + (targetX - startX) * flight + Math.sin(elapsed * 18) * (1 - flight) * 10;
  const beeY = startY + (targetY - startY) * flight - Math.sin(flight * Math.PI) * 62;

  if (elapsed < 1.2) {
    drawBee(context, beeX, beeY, .7, -1, time * 2);
  } else {
    // The bee recoils after contact while Babu reacts.
    drawBee(context, targetX + 22 + Math.sin(elapsed * 12) * 7, targetY - 17 - Math.min(35, (elapsed - 1.2) * 20), .62, 1, time * 2);
  }

  if (elapsed >= 1.08) {
    const pulse = 1 + Math.sin(elapsed * 18) * .14;
    context.save();
    context.translate(targetX, targetY);
    context.scale(pulse, pulse);
    context.fillStyle = "#ffd52f";
    context.strokeStyle = "#d7352f";
    context.lineWidth = 5;
    context.beginPath();
    for (let i = 0; i < 16; i++) {
      const angle = i * TAU / 16;
      const radius = i % 2 ? 18 : 37;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (i === 0) context.moveTo(px, py); else context.lineTo(px, py);
    }
    context.closePath(); context.fill(); context.stroke();
    context.fillStyle = "#a92024";
    context.font = "900 22px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("!", 0, 1);
    context.restore();
    return true;
  }
  return false;
}

function drawPainShoutMarks(context, babuX, groundY) {
  if (!isBabuShouting) return;
  const headY = groundY - 220;
  context.save();
  context.strokeStyle = "#d52f35";
  context.lineWidth = 7;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(babuX - 48, headY - 20); context.lineTo(babuX - 86, headY - 43);
  context.moveTo(babuX - 54, headY + 2); context.lineTo(babuX - 99, headY + 1);
  context.moveTo(babuX - 47, headY + 24); context.lineTo(babuX - 84, headY + 47);
  context.stroke();
  context.fillStyle = "#d52f35";
  context.font = "900 28px system-ui, sans-serif";
  context.textAlign = "center";
  context.fillText("!", babuX - 108, headY - 48);
  context.restore();
}

function drawCyclingBabu(context, x, groundY, scale, time) {
  context.save();
  context.translate(x, groundY - 66 * scale);
  context.scale(scale, scale);
  const pedal = time * 8.5;

  drawParkedCycle(context, 0, 0, 1, pedal);

  // Bent legs follow opposite sides of the rotating crank.
  const hipX = -62;
  const hipY = -104;
  for (let side = 0; side < 2; side++) {
    const angle = pedal + side * Math.PI;
    const pedalX = -7 + Math.cos(angle) * 22;
    const pedalY = 2 + Math.sin(angle) * 22;
    const kneeX = hipX + 24 + Math.cos(angle) * 33;
    const kneeY = hipY + 53 + Math.sin(angle) * 20;
    context.beginPath(); context.moveTo(hipX + side * 12, hipY); context.lineTo(kneeX, kneeY); context.lineTo(pedalX, pedalY); line(context, 24, "#111");
    context.beginPath(); context.moveTo(hipX + side * 12, hipY); context.lineTo(kneeX, kneeY); context.lineTo(pedalX, pedalY); line(context, 16, "#b87855");
    oval(context, pedalX + 8, pedalY, 21, 8, "#523328", "#111", 4, -.1);
  }

  // White dhoti gathered over the saddle.
  context.beginPath();
  context.moveTo(-105, -135); context.lineTo(-20, -136); context.lineTo(-23, -84);
  context.quadraticCurveTo(-59, -72, -101, -91); context.closePath();
  shape(context, "#eeeadd", "#111", 6);
  context.beginPath(); context.moveTo(-61, -131); context.lineTo(-60, -88); line(context, 3, "#c5c0b4");

  // Leaning torso in a white vest.
  context.save();
  context.translate(-61, -137);
  context.rotate(.17);
  context.beginPath();
  context.moveTo(-48, -126); context.quadraticCurveTo(0, -150, 48, -120);
  context.lineTo(42, 2); context.quadraticCurveTo(0, 18, -44, 2); context.closePath();
  shape(context, "#f8f8f2", "#111", 7);
  context.beginPath(); context.moveTo(-18, -134); context.quadraticCurveTo(-13, -92, 3, -77); context.quadraticCurveTo(22, -94, 24, -130); line(context, 5, "#c8c8c2");

  // Both hands land on the real handlebar grip after this torso's lean transform.
  const handleGrips = [
    { shoulderX: -38, handX: 143, handY: -3 },
    { shoulderX: 36, handX: 151, handY: 1 }
  ];
  for (const { shoulderX, handX, handY } of handleGrips) {
    context.beginPath(); context.moveTo(shoulderX, -112); context.quadraticCurveTo(shoulderX + 42, -55, handX, handY); line(context, 22, "#111");
    context.beginPath(); context.moveTo(shoulderX, -112); context.quadraticCurveTo(shoulderX + 42, -55, handX, handY); line(context, 14, "#b87855");
    oval(context, handX, handY, 10, 12, "#b87855", "#111", 4);
  }

  // Neck and pain-stricken head.
  context.beginPath(); context.moveTo(-20, -137); context.lineTo(-18, -164); context.lineTo(23, -164); context.lineTo(27, -136); context.closePath(); shape(context, "#b87855", "#111", 5);
  context.save(); context.translate(2, -220); context.rotate(Math.sin(time * 20) * .025);
  oval(context, -43, 0, 15, 25, "#b87855", "#111", 5); oval(context, 44, 0, 15, 25, "#b87855", "#111", 5);
  context.beginPath(); context.moveTo(-40, -63); context.bezierCurveTo(-16, -88, 28, -83, 43, -55); context.bezierCurveTo(57, -24, 49, 38, 18, 59); context.bezierCurveTo(-15, 77, -43, 43, -49, 7); context.bezierCurveTo(-54, -23, -53, -44, -40, -63); context.closePath(); shape(context, "#b87855", "#111", 7);
  context.beginPath(); context.moveTo(-46, -18); context.bezierCurveTo(-57, -61, -28, -94, 9, -95); context.bezierCurveTo(43, -94, 61, -61, 48, -24); context.bezierCurveTo(23, -40, -8, -44, -46, -18); context.closePath(); shape(context, "#171719", "#111", 6);
  // Angled brows, wide eyes, glasses, and painful open mouth.
  context.beginPath(); context.moveTo(-37, -34); context.lineTo(-3, -23); context.moveTo(12, -23); context.lineTo(47, -35); line(context, 7, "#111");
  oval(context, -20, -3, 12, 15, "#f7efe5", "#111", 4); oval(context, 26, -3, 12, 15, "#f7efe5", "#111", 4);
  oval(context, -17, -1, 6, 9, "#111"); oval(context, 29, -1, 6, 9, "#111");
  context.strokeStyle = "#c6a05c"; context.lineWidth = 5; context.beginPath(); context.roundRect(-40, -25, 38, 35, 11); context.roundRect(7, -25, 38, 35, 11); context.moveTo(-2, -10); context.lineTo(7, -10); context.stroke();
  context.beginPath(); context.ellipse(7, 38, 15, 19, 0, 0, TAU); shape(context, "#5a2020", "#111", 5);
  // Wind-blown glasses chain.
  context.beginPath(); context.moveTo(-40, -5); context.quadraticCurveTo(-69, 18, -82, 42); context.moveTo(45, -5); context.quadraticCurveTo(70, 13, 79, 38); line(context, 4, "#c6a05c");
  context.restore();
  context.restore();

  context.restore();
}

function drawRoadJourney(context, rideTime) {
  // Moving side-view road environment.
  const sky = context.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#72c8f5"); sky.addColorStop(1, "#d9f3ff");
  context.fillStyle = sky; context.fillRect(0, 0, W, H);
  cloud(context, 120 - (rideTime * 28 % 250), 115, .75);
  cloud(context, 680 - (rideTime * 22 % 340), 90, .62);

  // Scrolling distant bushes and roadside trees.
  context.fillStyle = "#67b852"; context.fillRect(0, 390, W, 135);
  for (let i = -2; i < 10; i++) {
    const tx = ((i * 170 - rideTime * 150) % 1700 + 1700) % 1700 - 160;
    context.fillStyle = "#77502c"; context.fillRect(tx - 7, 313, 14, 115);
    oval(context, tx, 292, 52, 68, i % 2 ? "#3ea94a" : "#58ba53", "#277d36", 4);
  }

  context.fillStyle = "#666e76"; context.fillRect(0, 515, W, 185);
  context.fillStyle = "#f2cf50"; context.fillRect(0, 521, W, 8);
  context.fillStyle = "#fff";
  const stripeOffset = (rideTime * 240) % 190;
  for (let x = -190; x < W + 190; x += 190) context.fillRect(x - stripeOffset, 618, 105, 9);

  // Babu rides across the frame for roughly four seconds.
  const rideProgress = smooth(rideTime / 4);
  const riderX = 245 + rideProgress * 700;
  drawCyclingBabu(context, riderX, 652, .88, rideTime);

  // End the travel shot after four seconds instead of riding indefinitely.
  const fade = clamp01((rideTime - 4) / .8);
  if (fade > 0) {
    context.fillStyle = `rgba(16,27,34,${fade})`;
    context.fillRect(0, 0, W, H);
  }
}

function drawHospitalArrival(context, arrivalTime) {
  // Bright hospital exterior matching the established project style.
  const sky = context.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#78caf3"); sky.addColorStop(1, "#dff5ff");
  context.fillStyle = sky; context.fillRect(0, 0, W, H);
  cloud(context, 90, 105, .72); cloud(context, 790, 80, .62); cloud(context, 1030, 130, .55);
  context.fillStyle = "#71c45b"; context.fillRect(0, 465, W, 105);

  // Side wings.
  context.fillStyle = "#f7f9f8";
  context.fillRect(95, 272, 280, 270); context.fillRect(825, 272, 280, 270);
  context.strokeStyle = "#8da2a8"; context.lineWidth = 5;
  context.strokeRect(95, 272, 280, 270); context.strokeRect(825, 272, 280, 270);
  context.fillStyle = "#31559b"; context.fillRect(85, 255, 300, 17); context.fillRect(815, 255, 300, 17);

  // Central hospital tower.
  context.fillStyle = "#fff"; context.fillRect(350, 125, 500, 417);
  context.strokeStyle = "#95a9ae"; context.lineWidth = 5; context.strokeRect(350, 125, 500, 417);
  context.fillStyle = "#31559b"; context.fillRect(330, 109, 540, 18); context.fillRect(330, 196, 540, 18);
  context.fillStyle = "#274d72"; context.font = "800 52px system-ui, sans-serif"; context.textAlign = "center"; context.fillText("HOSPITAL", 600, 178);

  // Medical emblem.
  oval(context, 600, 276, 46, 46, "#e64d54", "#fff", 7);
  context.fillStyle = "white"; context.fillRect(589, 244, 22, 64); context.fillRect(568, 265, 64, 22);

  // Repeated reflective windows.
  for (const x of [125, 200, 275, 855, 930, 1005]) {
    for (const y of [315, 410]) {
      context.fillStyle = "#a9dded"; context.fillRect(x, y, 45, 58);
      context.strokeStyle = "#315a78"; context.lineWidth = 4; context.strokeRect(x, y, 45, 58);
      context.beginPath(); context.moveTo(x + 22, y); context.lineTo(x + 22, y + 58); line(context, 2, "#fff");
    }
  }

  // Glass entrance and emergency canopy.
  context.fillStyle = "#39799e"; context.fillRect(470, 375, 260, 18);
  context.fillStyle = "#d84a4e"; context.fillRect(486, 393, 228, 32);
  context.fillStyle = "white"; context.font = "800 20px system-ui, sans-serif"; context.fillText("EMERGENCY", 600, 416);
  const glass = context.createLinearGradient(488, 426, 712, 542); glass.addColorStop(0, "#d8f6ff"); glass.addColorStop(1, "#83c8e2");
  context.fillStyle = glass; context.fillRect(488, 426, 224, 116);
  context.strokeStyle = "#315a78"; context.lineWidth = 5; context.strokeRect(488, 426, 224, 116);
  context.beginPath(); context.moveTo(600, 426); context.lineTo(600, 542); context.moveTo(544, 426); context.lineTo(544, 542); context.moveTo(656, 426); context.lineTo(656, 542); line(context, 4, "#315a78");

  // Driveway and foreground road.
  context.fillStyle = "#e9deca"; context.beginPath(); context.moveTo(430, 542); context.lineTo(770, 542); context.lineTo(900, H); context.lineTo(300, H); context.closePath(); context.fill();
  context.fillStyle = "#68717a"; context.fillRect(0, 603, W, 97);
  context.fillStyle = "#f4cf52"; context.fillRect(0, 598, W, 7);
  context.fillStyle = "#fff"; for (let x = 25; x < W; x += 180) context.fillRect(x, 650, 100, 8);

  // Babu rides in, brakes, parks, and painfully walks through the doors.
  const approach = smooth(arrivalTime / 2.4);
  const riderX = 120 + approach * 475;
  if (arrivalTime < 2.45) {
    drawCyclingBabu(context, riderX, 650, .72, Math.min(arrivalTime, 2.4));
  } else {
    drawParkedCycle(context, 595, 602, .72);
    const enterProgress = smooth((arrivalTime - 2.5) / 1.35);
    const enterGround = 650 - enterProgress * 103;
    const enterScale = .55 - enterProgress * .2;
    drawWalkingBabuRao(context, 595, enterGround, enterScale, arrivalTime, enterProgress < 1, "stung");
  }

  // Fade up from the preceding road shot.
  const reveal = 1 - smooth(arrivalTime / .75);
  if (reveal > 0) { context.fillStyle = `rgba(16,27,34,${reveal})`; context.fillRect(0, 0, W, H); }
}

function drawCabinDoctor(context, x, groundY, scale, time = 0, talking = false, fainted = false, examining = false, shocked = false) {
  context.save();
  context.translate(x, groundY);
  context.scale(scale, scale);

  // Shoes and trousers.
  oval(context, -26, 0, 34, 12, "#4b271c", "#111", 5);
  oval(context, 35, 0, 34, 12, "#4b271c", "#111", 5);
  context.beginPath(); context.moveTo(-44, -210); context.lineTo(-12, -12); context.lineTo(-49, -10); context.lineTo(-75, -208); context.closePath(); shape(context, "#173f58", "#111", 7);
  context.beginPath(); context.moveTo(5, -210); context.lineTo(55, -10); context.lineTo(20, -10); context.lineTo(-31, -210); context.closePath(); shape(context, "#173f58", "#111", 7);

  // Hands and long white coat.
  context.beginPath(); context.moveTo(-93, -330); context.lineTo(-111, -195); line(context, 25, "#111"); context.beginPath(); context.moveTo(-93, -330); context.lineTo(-111, -195); line(context, 16, "#c9793d"); oval(context, -111, -186, 12, 17, "#c9793d", "#111", 5);
  if (!examining) {
    context.beginPath(); context.moveTo(83, -330); context.lineTo(101, -195); line(context, 25, "#111"); context.beginPath(); context.moveTo(83, -330); context.lineTo(101, -195); line(context, 16, "#c9793d"); oval(context, 101, -186, 12, 17, "#c9793d", "#111", 5);
  }
  context.beginPath(); context.moveTo(-82, -368); context.quadraticCurveTo(0, -406, 84, -365); context.lineTo(73, -160); context.quadraticCurveTo(0, -135, -76, -163); context.closePath(); shape(context, "#fbfbf8", "#111", 8);
  context.beginPath(); context.moveTo(-16, -390); context.lineTo(0, -350); context.lineTo(17, -390); context.lineTo(30, -204); context.lineTo(0, -186); context.lineTo(-28, -205); context.closePath(); shape(context, "#24748d", "#111", 5);

  // Neck and friendly head turned toward Babu.
  context.beginPath(); context.moveTo(-25, -396); context.lineTo(-21, -431); context.lineTo(28, -431); context.lineTo(31, -396); context.closePath(); shape(context, "#c9793d", "#111", 5);
  context.save(); context.translate(4, -485); context.rotate(.08);
  oval(context, -44, 0, 15, 24, "#c9793d", "#111", 5); oval(context, 45, 0, 15, 24, "#c9793d", "#111", 5);
  context.beginPath(); context.moveTo(-40, -62); context.bezierCurveTo(-14, -85, 31, -80, 44, -51); context.bezierCurveTo(55, -21, 46, 37, 16, 57); context.bezierCurveTo(-16, 71, -42, 40, -48, 6); context.bezierCurveTo(-52, -22, -51, -45, -40, -62); context.closePath(); shape(context, "#c9793d", "#111", 7);
  context.beginPath(); context.moveTo(-47, -25); context.bezierCurveTo(-60, -67, -27, -96, 13, -94); context.bezierCurveTo(48, -91, 61, -56, 46, -26); context.bezierCurveTo(20, -41, -9, -45, -47, -25); context.closePath(); shape(context, "#15161a", "#111", 6);
  context.beginPath();
  if (shocked) {
    context.moveTo(-37, -42); context.lineTo(-4, -52);
    context.moveTo(12, -52); context.lineTo(47, -40);
  } else {
    context.moveTo(-35, -35); context.quadraticCurveTo(-18, -46, -2, -34);
    context.moveTo(12, -34); context.quadraticCurveTo(30, -46, 45, -31);
  }
  line(context, 6, "#111");
  oval(context, -19, -12, shocked ? 14 : 11, shocked ? 18 : 14, "white", "#111", 4);
  oval(context, 28, -10, shocked ? 14 : 11, shocked ? 18 : 14, "white", "#111", 4);
  if (fainted) {
    context.beginPath();
    context.moveTo(-25, -18); context.lineTo(-13, -6); context.moveTo(-13, -18); context.lineTo(-25, -6);
    context.moveTo(22, -16); context.lineTo(34, -4); context.moveTo(34, -16); context.lineTo(22, -4);
    line(context, 4, "#111");
  } else {
    // Pupils point right toward Babu Rao instead of staring out at the viewer.
    oval(context, -11, -10, 5, 7, "#30251e"); oval(context, 36, -8, 5, 7, "#30251e");
  }
  if (shocked) {
    context.beginPath(); context.ellipse(6, 31, 15, 19, 0, 0, TAU); shape(context, "#67282a", "#111", 5);
  } else if (talking && speechSynthesis.speaking && Math.sin(time * 13) > -.2) {
    context.beginPath(); context.ellipse(6, 31, 14, 11, 0, 0, TAU); shape(context, "#67282a", "#111", 5);
  } else {
    context.beginPath(); context.moveTo(-20, 28); context.quadraticCurveTo(5, 45, 31, 24); line(context, 5, "#111");
  }
  context.restore();

  // Stethoscope.
  context.beginPath(); context.moveTo(-43, -377); context.bezierCurveTo(-73, -327, -56, -278, -18, -282); context.moveTo(46, -378); context.bezierCurveTo(69, -323, 52, -281, 17, -283); line(context, 8, "#26383d");
  oval(context, 0, -282, 13, 13, "#718084", "#111", 4);
  context.restore();
}

function drawCabinDialogueBubble(context) {
  if (!cabinSpeaker || !cabinVisibleText) return;
  const x = cabinSpeaker === "doctor" ? 430 : 330;
  const y = 32;
  const width = 620;
  const height = 112;
  context.save();
  context.fillStyle = "rgba(255,255,255,.97)";
  context.strokeStyle = cabinSpeaker === "doctor" ? "#24748d" : "#7a4330";
  context.lineWidth = 6;
  context.beginPath(); context.roundRect(x, y, width, height, 24); context.fill(); context.stroke();
  context.beginPath();
  if (cabinSpeaker === "doctor") {
    context.moveTo(x + 90, y + height - 3); context.lineTo(x + 48, y + height + 34); context.lineTo(x + 118, y + height - 5);
  } else {
    context.moveTo(x + width - 95, y + height - 3); context.lineTo(x + width - 48, y + height + 34); context.lineTo(x + width - 125, y + height - 5);
  }
  context.fill(); context.stroke();

  context.fillStyle = "#25292c";
  context.font = "600 19px 'Noto Sans Devanagari', 'Mangal', system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  const words = cabinVisibleText.split(" ");
  const lines = [];
  let row = "";
  for (const word of words) {
    const test = row ? `${row} ${word}` : word;
    if (context.measureText(test).width > width - 48 && row) { lines.push(row); row = word; } else row = test;
  }
  lines.push(row);
  const firstY = y + height / 2 - (lines.length - 1) * 13;
  lines.forEach((text, index) => context.fillText(text, x + width / 2, firstY + index * 26));
  context.restore();
}

function drawDoctorCabinMeeting(context, cabinTime) {
  // Cabin wall and floor.
  context.fillStyle = "#d8d4ca"; context.fillRect(0, 0, W, 495);
  context.fillStyle = "#6e9da0"; context.fillRect(0, 495, W, 205);
  context.fillStyle = "#f7f0df"; context.fillRect(0, 487, W, 12);

  // Cabinets and medical wall details.
  context.fillStyle = "#f4f7f5"; context.fillRect(55, 112, 215, 270); context.strokeStyle = "#8fa1a3"; context.lineWidth = 6; context.strokeRect(55, 112, 215, 270);
  for (let y = 160; y < 360; y += 48) { context.beginPath(); context.moveTo(55, y); context.lineTo(270, y); line(context, 3, "#a4b2b3"); }
  const bottles = ["#e95c59", "#5eb7cb", "#f2c64d", "#78bd69"];
  for (let row = 0; row < 5; row++) for (let col = 0; col < 7; col++) { context.fillStyle = bottles[(row + col) % 4]; context.fillRect(70 + col * 27, 126 + row * 48, 15, 27); }
  context.fillStyle = "#faf8ed"; context.fillRect(470, 105, 235, 170); context.strokeStyle = "#9c704c"; context.lineWidth = 6; context.strokeRect(470, 105, 235, 170);
  context.fillStyle = "#bec5c2"; context.fillRect(570, 132, 12, 107); oval(context, 576, 128, 12, 12, "#bec5c2");
  context.fillStyle = "#f7f1de"; context.fillRect(800, 130, 95, 125); context.strokeStyle = "#8b603a"; context.strokeRect(800, 130, 95, 125);

  // Consultation desk and examination bed.
  context.fillStyle = "#70451f"; context.fillRect(325, 405, 370, 20); context.fillRect(340, 425, 115, 225); context.fillRect(665, 425, 20, 225);
  context.beginPath(); context.roundRect(510, 318, 120, 84, 10); shape(context, "#3d484c", "#263137", 6);
  context.fillStyle = "#1687a4"; context.beginPath(); context.roundRect(850, 405, 270, 36, 15); context.fill(); context.strokeStyle = "#315e67"; context.stroke();
  context.fillStyle = "#e6ebea"; context.fillRect(875, 440, 10, 140); context.fillRect(1080, 440, 10, 140);

  if (cabinTime > 2.35) startCabinConversation();

  // Doctor waits, steps closer for the check, then returns to speaking distance.
  const checking = cabinAction === "checking";
  const returningFromCheck = cabinAction === "doctor_advice";
  const checkProgress = checking
    ? smooth((currentSceneTime - cabinActionStartedAt) / 1.1)
    : returningFromCheck
      ? 1 - smooth((currentSceneTime - cabinActionStartedAt) / .65)
      : 0;
  const doctorX = 400 + checkProgress * 125;
  const fainting = cabinAction === "doctor_faint";
  const doctorShocked = cabinAction === "doctor_shocked";
  const faintProgress = fainting ? smooth((currentSceneTime - cabinActionStartedAt) / 1.15) : 0;
  context.save();
  context.translate(doctorX, 652);
  context.rotate(-1.37 * faintProgress);
  drawCabinDoctor(context, 0, 0, .7, cabinTime, cabinSpeaker === "doctor", faintProgress > .38, checking, doctorShocked);
  context.restore();

  if (faintProgress > .72) {
    const impact = smooth((faintProgress - .72) / .28);
    // Floor-impact dust puffs.
    oval(context, 88, 625, 42 * impact, 18 * impact, `rgba(235,238,229,${.75 * impact})`);
    oval(context, 142, 631, 31 * impact, 14 * impact, `rgba(245,246,239,${.68 * impact})`);
    // Dizzy stars circle the doctor's fallen head.
    context.save();
    context.fillStyle = "#ffd338";
    context.strokeStyle = "#a76c13";
    context.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const angle = cabinTime * 2.4 + i * TAU / 3;
      const sx = 105 + Math.cos(angle) * 48;
      const sy = 548 + Math.sin(angle) * 18;
      context.beginPath();
      for (let point = 0; point < 10; point++) {
        const a = point * Math.PI / 5 - Math.PI / 2;
        const r = point % 2 ? 6 : 13;
        const px = sx + Math.cos(a) * r;
        const py = sy + Math.sin(a) * r;
        if (!point) context.moveTo(px, py); else context.lineTo(px, py);
      }
      context.closePath(); context.fill(); context.stroke();
    }
    context.restore();
  }
  const enter = smooth(cabinTime / 2.1);
  const faintElapsed = fainting ? currentSceneTime - cabinActionStartedAt : 0;
  const escapeElapsed = cabinEscapeStartedAt === null ? 0 : currentSceneTime - cabinEscapeStartedAt;
  const escapeProgress = cabinEscapeStartedAt === null ? 0 : smooth(escapeElapsed / 1.45);
  const isEscaping = escapeProgress > 0;
  const babuX = 1120 - enter * 375 + escapeProgress * 560;
  const escapeBounce = isEscaping ? Math.abs(Math.sin(faintElapsed * 18)) * 13 : 0;
  let babuExpression = "stung";
  if (cabinAction === "babu_denies" || cabinAction === "doctor_why") babuExpression = "shockPain";
  if (cabinAction === "babu_punchline" || cabinAction === "doctor_faint") babuExpression = "painSmile";
  if (fainting && faintProgress > .72 && cabinEscapeStartedAt === null) babuExpression = "terrified";

  if (isEscaping) {
    // Comical speed streaks and dust trail as Babu bolts toward the exit.
    context.save();
    context.strokeStyle = "rgba(70,78,75,.65)";
    context.lineWidth = 6;
    context.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      const streakY = 460 + i * 35 + Math.sin(faintElapsed * 14 + i) * 8;
      context.beginPath();
      context.moveTo(babuX - 145 - i * 18, streakY);
      context.lineTo(babuX - 72, streakY);
      context.stroke();
    }
    const dustLife = 1 - escapeProgress * .45;
    oval(context, babuX - 72, 632, 38 * dustLife, 19 * dustLife, `rgba(238,232,213,${.72 * dustLife})`);
    oval(context, babuX - 122, 641, 27 * dustLife, 14 * dustLife, `rgba(248,244,228,${.62 * dustLife})`);
    context.restore();
  }

  // In conversation Babu looks left at the doctor; while fleeing he snaps right toward the exit.
  drawWalkingBabuRao(
    context,
    babuX,
    652 - escapeBounce,
    .55,
    isEscaping ? cabinTime * 2.25 : cabinTime,
    enter < 1 || isEscaping,
    babuExpression,
    isEscaping ? 1 : -1
  );

  // Animated stethoscope check between the first plea and doctor's advice.
  if (checking) {
    const pulse = 1 + Math.sin(cabinTime * 9) * .08;
    const chestX = babuX - 8;
    const chestY = 486;

    // The doctor's right arm bends naturally from his shoulder to Babu's chest.
    context.beginPath();
    context.moveTo(doctorX + 58, 421);
    context.quadraticCurveTo(doctorX + 105, 456, chestX - 18, chestY - 2);
    line(context, 20, "#111");
    context.beginPath();
    context.moveTo(doctorX + 58, 421);
    context.quadraticCurveTo(doctorX + 105, 456, chestX - 18, chestY - 2);
    line(context, 13, "#c9793d");
    oval(context, chestX - 13, chestY, 11, 14, "#c9793d", "#111", 4, -.55);

    // Flexible tube runs from the doctor's neck to the chest piece in his hand.
    context.beginPath();
    context.moveTo(doctorX + 8, 385);
    context.bezierCurveTo(doctorX + 70, 405, doctorX + 98, 468, chestX, chestY);
    line(context, 7, "#26383d");
    oval(context, chestX, chestY, 14 * pulse, 14 * pulse, "#78878a", "#111", 5);
  }

  drawCabinDialogueBubble(context);

  // Fade in from the hospital entrance.
  const reveal = 1 - smooth(cabinTime / .75);
  if (reveal > 0) { context.fillStyle = `rgba(16,27,34,${reveal})`; context.fillRect(0, 0, W, H); }

  // Hold the joke for a beat, follow Babu's escape, then close the scene.
  const closingFade = cabinEscapeStartedAt === null ? 0 : smooth((escapeElapsed - 1.05) / 1.05);
  if (closingFade > 0) {
    context.fillStyle = `rgba(16,27,34,${closingFade})`;
    context.fillRect(0, 0, W, H);
  }
}

function drawHouse(context, time = 0, doorOpen = 0) {
  // House wall and shaded side.
  context.fillStyle = "#e7bd77"; context.fillRect(118, 282, 410, 261);
  context.fillStyle = "#c99050"; context.beginPath(); context.moveTo(528, 282); context.lineTo(614, 337); context.lineTo(614, 543); context.lineTo(528, 543); context.closePath(); context.fill();
  context.strokeStyle = "#724323"; context.lineWidth = 7; context.strokeRect(118, 282, 410, 261);

  // Clean plaster trim, foundation, and strong corner posts.
  context.fillStyle = "#f3d79e"; context.fillRect(126, 296, 8, 239); context.fillRect(512, 296, 10, 239);
  context.fillStyle = "#9b7049"; context.fillRect(118, 525, 410, 18);
  context.fillStyle = "#6f482d"; context.fillRect(111, 527, 424, 16);

  // Red tiled roof.
  context.beginPath(); context.moveTo(75, 296); context.lineTo(292, 160); context.lineTo(571, 294); context.closePath(); shape(context, "#b84c32", "#6e321f", 9);
  // Light roof edging adds depth without the removed brown roof lines.
  context.beginPath(); context.moveTo(78, 296); context.lineTo(292, 163); context.lineTo(568, 294); line(context, 7, "#dc7652");
  context.beginPath(); context.moveTo(75, 296); context.lineTo(571, 294); line(context, 11, "#73351f");
  context.beginPath(); context.moveTo(82, 290); context.lineTo(563, 289); line(context, 5, "#e3875e");

  // Small chimney.
  context.fillStyle = "#8e4630"; context.fillRect(418, 160, 46, 80); context.strokeStyle = "#60301f"; context.lineWidth = 6; context.strokeRect(418, 160, 46, 80);
  context.fillStyle = "#663422"; context.fillRect(408, 151, 66, 15);

  // Front door (kept unobstructed for Babu Rao's later exit animation).
  context.fillStyle = "#2b211c"; context.fillRect(306, 349, 117, 194);
  context.strokeStyle = "#4d2a18"; context.lineWidth = 7; context.strokeRect(306, 349, 117, 194);
  context.save();
  context.translate(306, 349);
  context.scale(1 - doorOpen * .84, 1);
  context.fillStyle = "#74401f"; context.fillRect(0, 0, 117, 194);
  context.strokeStyle = "#4d2a18"; context.lineWidth = 7; context.strokeRect(0, 0, 117, 194);
  for (let x = 21; x < 114; x += 25) { context.beginPath(); context.moveTo(x, 6); context.lineTo(x, 188); line(context, 2, "#9a5c32"); }
  oval(context, 92, 97, 7, 7, "#e2ae45", "#4d2a18", 3);
  context.restore();

  // Small porch shade sits in front of the door frame.
  context.beginPath();
  context.moveTo(286, 344); context.lineTo(435, 344); context.lineTo(418, 365); context.lineTo(300, 365); context.closePath();
  shape(context, "#9f4930", "#63301f", 5);

  // Windows are individually sized so the narrow right section stays clear of the door.
  for (const { x, width } of [{ x: 158, width: 86 }, { x: 445, width: 56 }]) {
    context.fillStyle = "#f5dfaa"; context.fillRect(x - 9, 336, width + 18, 109);
    context.fillStyle = "#a7dded"; context.fillRect(x, 345, width, 91);
    context.strokeStyle = "#4e6e76"; context.lineWidth = 6; context.strokeRect(x, 345, width, 91);
    context.beginPath(); context.moveTo(x + width / 2, 345); context.lineTo(x + width / 2, 436); context.moveTo(x, 390); context.lineTo(x + width, 390); line(context, 4, "#4e6e76");
    context.fillStyle = "#4b817d"; context.fillRect(x - 22, 340, 17, 102); context.fillRect(x + width + 5, 340, 17, 102);
  }

  // Warm entrance lamp.
  const glowPulse = .82 + Math.sin(time * 2.4) * .1;
  context.save();
  context.globalCompositeOperation = "screen";
  const lampGlow = context.createRadialGradient(279, 405, 3, 279, 405, 92);
  lampGlow.addColorStop(0, `rgba(240,255,255,${.98 * glowPulse})`);
  lampGlow.addColorStop(.18, `rgba(80,225,255,${.88 * glowPulse})`);
  lampGlow.addColorStop(.55, `rgba(35,145,255,${.5 * glowPulse})`);
  lampGlow.addColorStop(1, "rgba(25,105,255,0)");
  context.fillStyle = lampGlow;
  context.beginPath(); context.arc(279, 405, 92, 0, TAU); context.fill();
  context.restore();

  // Animated rays make the active light obvious against the house wall.
  context.save();
  context.translate(279, 405);
  context.rotate(Math.sin(time * 1.8) * .08);
  context.strokeStyle = `rgba(91,226,255,${.82 * glowPulse})`;
  context.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    const angle = i * TAU / 8;
    context.beginPath();
    context.moveTo(Math.cos(angle) * 25, Math.sin(angle) * 25);
    context.lineTo(Math.cos(angle) * 39, Math.sin(angle) * 39);
    context.stroke();
  }
  context.restore();
  context.beginPath(); context.moveTo(279, 376); context.lineTo(279, 394); line(context, 5, "#4d3624");
  oval(context, 279, 405, 15, 19, "#27c9ff", "#244b6a", 4);
  oval(context, 275, 399, 5, 8, "#f3ffff");
  context.beginPath(); context.moveTo(267, 391); context.lineTo(291, 391); line(context, 5, "#5f432b");

  // Front step and name plate.
  context.fillStyle = "#8e765c"; context.fillRect(284, 543, 159, 17); context.fillRect(269, 560, 189, 15);
  context.fillStyle = "#f4ddb1"; context.fillRect(319, 310, 91, 24); context.strokeStyle = "#70452b"; context.lineWidth = 3; context.strokeRect(319, 310, 91, 24);
  context.fillStyle = "#52301d"; context.font = "700 13px system-ui, sans-serif"; context.textAlign = "center"; context.fillText("BABU RAO", 364, 327);

  // Clay water pot beside the door.
  context.beginPath(); context.moveTo(251, 486); context.bezierCurveTo(226, 510, 231, 545, 261, 552); context.bezierCurveTo(291, 544, 296, 510, 271, 486); context.closePath(); shape(context, "#bc6039", "#6c3925", 5);
  oval(context, 261, 486, 17, 7, "#733d27", "#552919", 4);
}

function drawEnvironment(context, time = 0) {
  currentSceneTime = time;
  const journeyElapsed = journeyStartSceneTime === null ? -1 : time - journeyStartSceneTime;
  if (journeyElapsed >= 1.75) {
    const rideTime = journeyElapsed - 1.75;
    if (rideTime < 4.8) {
      drawRoadJourney(context, rideTime);
    } else {
      const hospitalTime = rideTime - 4.8;
      if (hospitalTime < 4.1) {
        drawHospitalArrival(context, hospitalTime);
      } else {
        drawDoctorCabinMeeting(context, hospitalTime - 4.1);
      }
    }
    return;
  }
  // Sky.
  const sky = context.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#4aa5ed"); sky.addColorStop(.65, "#c7ecff"); sky.addColorStop(1, "#eff9ee");
  context.fillStyle = sky; context.fillRect(0, 0, W, H);
  cloud(context, 82 + Math.sin(time * .18) * 24, 103, .8);
  cloud(context, 485 + Math.sin(time * .15 + 2) * 31, 87, .62);
  cloud(context, 864 + Math.sin(time * .2 + 4) * 27, 125, .75);

  // Distant hills.
  context.fillStyle = "#82c66d";
  context.beginPath(); context.moveTo(0, 430); context.quadraticCurveTo(155, 285, 320, 430); context.quadraticCurveTo(510, 250, 690, 430); context.quadraticCurveTo(865, 275, 1045, 430); context.lineTo(W, 430); context.lineTo(W, 575); context.lineTo(0, 575); context.closePath(); context.fill();

  const doorOpen = smooth((time - .8) / 1.15);

  // Smoke stays behind the roof while drifting with the wind.
  drawChimneySmoke(context, time);

  // House reserved on the left for Babu Rao's starting point.
  drawHouse(context, time, doorOpen);

  // Large tree and spreading branch.
  context.beginPath();
  context.moveTo(1020, 590); context.bezierCurveTo(990, 485, 1006, 315, 1034, 184); context.bezierCurveTo(954, 202, 875, 208, 774, 186); context.lineTo(790, 148); context.bezierCurveTo(900, 169, 973, 144, 1031, 107); context.bezierCurveTo(1068, 71, 1121, 72, 1147, 111); context.bezierCurveTo(1116, 243, 1118, 411, 1176, 590); context.closePath(); shape(context, "#9a4f25", "#5e321d", 9);
  context.beginPath(); context.moveTo(1050, 575); context.bezierCurveTo(1026, 424, 1085, 290, 1094, 137); context.moveTo(1019, 367); context.bezierCurveTo(1060, 292, 1080, 224, 1081, 143); line(context, 10, "#c36a32");

  // Tree canopy clusters.
  const canopy = [[758,93,100,67],[855,70,118,78],[963,76,119,76],[1083,67,125,80],[1160,115,92,65],[925,135,145,67],[721,150,91,60]];
  for (const [x,y,rx,ry] of canopy) {
    const windShift = Math.sin(time * 1.15 + x * .012) * 7;
    oval(context, x + windShift, y, rx, ry, y % 2 ? "#4fae21" : "#62c62a", "#347c1b", 5);
  }
  for (const [x,y] of [[725,75],[820,40],[913,61],[1024,38],[1125,55],[860,119]]) {
    oval(context, x + Math.sin(time * 1.3 + x) * 8, y, 43, 28, "#78d637");
  }

  // Beehive hanging from branch.
  const hiveSwing = Math.sin(time * 1.7) * 7;
  context.beginPath(); context.moveTo(887, 172); context.lineTo(887 + hiveSwing, 208); line(context, 8, "#664021");
  const hiveBands = [[887,226,54,21],[887,247,67,25],[887,271,76,27],[887,298,78,28],[887,325,70,25],[887,348,55,20]];
  for (let i = 0; i < hiveBands.length; i++) {
    const [x,y,rx,ry] = hiveBands[i]; oval(context, x + hiveSwing, y, rx, ry, i % 2 ? "#f7b719" : "#ffc928", "#d68d0d", 3);
  }
  oval(context, 887 + hiveSwing, 298, 27, 30, "#5a3218", "#b3720c", 5);

  // Bees animate-ready but currently static.
  drawBee(context, 735 + Math.sin(time * 1.7) * 54, 240 + Math.cos(time * 2.3) * 24, .8, 1, time);
  drawBee(context, 817 + Math.sin(time * 1.35 + 2) * 62, 375 + Math.cos(time * 2 + 1) * 29, .72, -1, time + .4);
  drawBee(context, 955 + Math.sin(time * 1.9 + 4) * 45, 281 + Math.cos(time * 2.5 + 3) * 20, .68, 1, time + .8);

  // Foreground plants, leaving the house entrance and path unobstructed.
  for (let x = 18; x < W; x += 70) {
    if (x > 225 && x < 610) continue;
    const sway = Math.sin(time * 2.1 + x * .03) * .09;
    leafyPlant(context, x, 575 + (x % 3) * 5, .9 + (x % 4) * .06, x % 2 ? 1 : -1, sway);
  }

  // Light wind streaks and a few drifting leaves.
  context.strokeStyle = "rgba(255,255,255,.45)";
  context.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const wx = ((time * (55 + i * 8) + i * 280) % 1350) - 90;
    const wy = 195 + i * 62;
    context.beginPath(); context.moveTo(wx, wy); context.quadraticCurveTo(wx + 42, wy - 10, wx + 92, wy); context.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const lx = ((time * (42 + i * 5) + 680 + i * 117) % 620) + 560;
    const ly = 175 + ((time * 31 + i * 83) % 270);
    oval(context, lx, ly, 10, 4, i % 2 ? "#4aa92c" : "#73c735", "#347c1b", 2, Math.sin(time * 4 + i));
  }

  // Clear dirt path reserved for Babu Rao and bicycle animation.
  context.beginPath();
  context.moveTo(198, H); context.bezierCurveTo(322, 594, 515, 568, 747, H); context.closePath();
  context.fillStyle = "#d8ad72"; context.fill();
  context.strokeStyle = "#b88b57"; context.lineWidth = 4; context.stroke();

  // Bamboo fence in front of the yard, with an open gate at the path.
  function fenceSection(x1, x2) {
    context.strokeStyle = "#79501f"; context.lineWidth = 13;
    context.beginPath(); context.moveTo(x1, 560); context.lineTo(x2, 560); context.moveTo(x1, 625); context.lineTo(x2, 625); context.stroke();
    for (let x = x1 + 15; x <= x2; x += 95) {
      context.beginPath(); context.moveTo(x, 535); context.lineTo(x, 660); context.moveTo(x, 560); context.lineTo(Math.min(x + 90, x2), 625); context.moveTo(x, 625); context.lineTo(Math.min(x + 90, x2), 560); line(context, 10, "#9b6a27");
      oval(context, x, 560, 8, 8, "#d19a3c", "#624218", 3); oval(context, x, 625, 8, 8, "#d19a3c", "#624218", 3);
    }
  }
  fenceSection(0, 260); fenceSection(725, W);

  // Babu Rao's bicycle parked naturally against the right bamboo fence.
  drawParkedCycle(context, 1037, 630, .72);

  // Foreground grass blades.
  context.strokeStyle = "#2c9138"; context.lineWidth = 4;
  for (let x = 0; x < W; x += 18) {
    const h = 23 + (x * 7 % 35);
    const grassSway = Math.sin(time * 2.4 + x * .04) * 11;
    context.beginPath(); context.moveTo(x, H); context.quadraticCurveTo(x + grassSway * .35, H - h / 2, x + grassSway, H - h); context.stroke();
  }

  // Babu Rao emerges after the door opens and walks toward the beehive.
  if (time > 1.7) {
    const walkProgress = smooth((time - 2.15) / 8.4);
    let babuX = 365 + walkProgress * 475;
    const babuGroundY = 552 + walkProgress * 99;
    const babuScale = .38 + walkProgress * .17;
    let isWalking = time > 2.15 && time < 10.55;
    if (journeyElapsed >= 0) {
      babuX = 840 + smooth(journeyElapsed / 1.65) * 145;
      isWalking = true;
    }
    const stingElapsed = stingStartSceneTime === null ? -1 : time - stingStartSceneTime;
    const hasBeenStung = stingElapsed >= 1.08;
    const reactionJump = hasBeenStung ? Math.abs(Math.sin(stingElapsed * 13)) * Math.max(0, 32 - stingElapsed * 5) : 0;
    const expression = hasBeenStung ? "stung" : time < 10.7 ? "happy" : "greedy";
    drawWalkingBabuRao(context, babuX, babuGroundY - reactionJump, babuScale, time, isWalking, expression);
    drawMusicNotes(context, babuX, babuGroundY, time);
    drawSneakyDialogue(context);
    drawStingAttack(context, time, babuX + 5, babuGroundY - 72);
    drawPainShoutMarks(context, babuX, babuGroundY - reactionJump);
  }
}

// Exported for a later scene containing Babu Rao and his bicycle.
window.drawBabuRaoHouseEnvironment = drawEnvironment;
window.BABU_RAO_HOUSE_DOOR = { x: 306, y: 349, width: 117, height: 194 };

function draw(time = 0) {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawEnvironment(ctx, time / 1000);
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const width = Math.min(innerWidth - 20, 1250);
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

let sceneStartTime = null;
function animate(time) {
  const elapsed = sceneStarted && sceneStartTime !== null ? time - sceneStartTime : 0;
  draw(elapsed);
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

startButton.addEventListener("click", () => {
  speechSynthesis?.cancel();
  sceneStarted = true;
  sceneStartTime = performance.now();
  isBabuSinging = false;
  isBabuTalkingSneaky = false;
  isBabuShouting = false;
  singingUtterance = null;
  sneakyUtterance = null;
  painUtterance = null;
  stingStartSceneTime = null;
  journeyStartSceneTime = null;
  cabinDialogueStarted = false;
  cabinAction = "waiting";
  cabinActionStartedAt = 0;
  cabinSpeaker = null;
  cabinVisibleText = "";
  cabinEscapeStartedAt = null;
  startButton.style.display = "none";
  window.setTimeout(singBabuRaoSong, 1700);
  window.setTimeout(speakSneakyThought, 10800);
});
