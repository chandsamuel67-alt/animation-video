document.body.style.cssText =
  "margin:0;min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#d9eafa;font-family:system-ui,sans-serif";

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

const brandLogo = new Image();
brandLogo.src = "comedy-bukhar-logo.png";
brandLogo.addEventListener("load", () => draw());

const dialogue =
  "तू जानता है? ए. पी. जे. अब्दुल कलाम और लाल बहादुर शास्त्री रात में केरोसिन के दीये की रोशनी में पढ़ाई किया करते थे।";
const rajeshDialogue = "तो दिन में वे लोग क्या करते थे?";
// Extra punctuation is audio direction: it creates setup and punchline pauses.
const rajeshSpokenDialogue = "तो दिन में वे लोग क्या करते थे?!";
const rahulQuestion = "तू जानता है?";
const rahulFact =
  "ए. पी. जे. अब्दुल कलाम... और लाल बहादुर शास्त्री... रात में, केरोसिन के दीये की रोशनी में, पढ़ाई किया करते थे!";
let isSpeaking = false;
let isRajeshSpeaking = false;
let showPunchlineReaction = false;
let animationFrame = 0;
let activeUtterance = null;
let scenePhase = "intro";
let introAlpha = 1;
let outroAlpha = 0;
let endingTimer = null;
let sunglassesRevealStart = 0;
let audioContext = null;
let musicGain = null;
let musicTimer = null;
let musicStep = 0;

function playMusicNote(frequency, duration = 0.13, volume = 0.7) {
  if (!audioContext || !musicGain) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const noteGain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(
    frequency * 0.985,
    now + duration,
  );
  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(noteGain).connect(musicGain);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function setMusicLevel(level, seconds = 0.12) {
  if (!audioContext || !musicGain) return;
  musicGain.gain.cancelScheduledValues(audioContext.currentTime);
  musicGain.gain.setTargetAtTime(level, audioContext.currentTime, seconds);
}

function startFunnyMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioContext) {
    audioContext = new AudioContextClass();
    musicGain = audioContext.createGain();
    musicGain.gain.value = 0.045;
    musicGain.connect(audioContext.destination);
  }
  audioContext.resume();
  if (musicTimer) clearInterval(musicTimer);
  musicStep = 0;

  // A sparse, bouncy bass pattern stays out of the speech frequency range.
  const notes = [196, 246.94, 220, 293.66, 196, 261.63, 220, 329.63];
  playMusicNote(notes[0]);
  musicTimer = window.setInterval(() => {
    musicStep = (musicStep + 1) % notes.length;
    playMusicNote(notes[musicStep], musicStep % 2 ? 0.1 : 0.15, 0.82);
  }, 310);
}

function finishFunnyMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  if (!audioContext) return;
  // A tiny three-note comedy sting accompanies the sunglasses reveal.
  setMusicLevel(0.09, 0.04);
  playMusicNote(261.63, 0.12, 0.8);
  window.setTimeout(() => playMusicNote(329.63, 0.12, 0.8), 130);
  window.setTimeout(() => playMusicNote(523.25, 0.3, 0.9), 260);
  window.setTimeout(() => setMusicLevel(0.0001, 0.08), 700);
}

function stopFunnyMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  setMusicLevel(0.0001, 0.05);
}

const speakButton = document.createElement("button");
speakButton.textContent = "▶ Start Story";
speakButton.style.cssText = `
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 2;
  padding: 11px 22px;
  border: 3px solid #111;
  border-radius: 999px;
  background: #ffd65a;
  color: #111;
  font: 700 16px system-ui, sans-serif;
  box-shadow: 0 4px 0 #111;
  cursor: pointer;
`;
document.body.appendChild(speakButton);

const exportButton = document.createElement("button");
exportButton.textContent = "⬇ Export Video";
exportButton.style.cssText = speakButton.style.cssText;
exportButton.style.left = "auto";
exportButton.style.right = "18px";
exportButton.style.transform = "none";
exportButton.style.background = "#70bce7";
document.body.appendChild(exportButton);

let videoRecorder = null;
let videoChunks = [];
let captureDisplayStream = null;
let isExporting = false;
let exportMimeType = "video/webm";

async function beginVideoExport() {
  if (
    !canvas.captureStream ||
    !window.MediaRecorder ||
    !navigator.mediaDevices?.getDisplayMedia
  ) {
    alert("Video export requires a recent version of Chrome or Edge.");
    return;
  }

  try {
    alert(
      'In the next window, choose "This Tab" (or the current Chrome tab) and turn on "Share tab audio". Do not choose Window or Entire Screen.',
    );
    captureDisplayStream = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: "browser" },
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
      preferCurrentTab: true,
      selfBrowserSurface: "include",
      systemAudio: "include",
      surfaceSwitching: "exclude",
    });

    const audioTracks = captureDisplayStream.getAudioTracks();
    if (!audioTracks.length) {
      captureDisplayStream.getTracks().forEach((track) => track.stop());
      alert('Please export again and enable "Share tab audio".');
      return;
    }

    const displaySurface = captureDisplayStream
      .getVideoTracks()[0]
      ?.getSettings().displaySurface;
    if (displaySurface && displaySurface !== "browser") {
      captureDisplayStream.getTracks().forEach((track) => track.stop());
      alert(
        'Please try again and select the current browser tab—not a window or the entire screen—then enable "Share tab audio".',
      );
      return;
    }

    // Record the browser tab's native video and audio tracks together. This
    // preserves speechSynthesis output and avoids canvas origin restrictions.
    const recordingStream = new MediaStream([
      ...captureDisplayStream.getVideoTracks(),
      ...audioTracks,
    ]);
    const supportedTypes = [
      "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
    ];
    exportMimeType =
      supportedTypes.find((type) => MediaRecorder.isTypeSupported(type)) ||
      "video/webm";

    videoChunks = [];
    videoRecorder = new MediaRecorder(recordingStream, {
      mimeType: exportMimeType,
      videoBitsPerSecond: 5_000_000,
    });
    videoRecorder.ondataavailable = (event) => {
      if (event.data.size) videoChunks.push(event.data);
    };
    videoRecorder.onstop = downloadExportedVideo;
    videoRecorder.start(250);
    isExporting = true;
    exportButton.style.display = "none";
    speakDialogue();
  } catch (error) {
    if (error.name !== "NotAllowedError")
      alert(`Could not start export: ${error.message}`);
  }
}

function stopVideoExport() {
  if (!isExporting || !videoRecorder) return;
  isExporting = false;
  if (videoRecorder.state !== "inactive") videoRecorder.stop();
  captureDisplayStream?.getTracks().forEach((track) => track.stop());
}

function downloadExportedVideo() {
  const videoBlob = new Blob(videoChunks, { type: exportMimeType });
  const videoUrl = URL.createObjectURL(videoBlob);
  const downloadLink = document.createElement("a");
  downloadLink.href = videoUrl;
  const extension = exportMimeType.startsWith("video/mp4") ? "mp4" : "webm";
  downloadLink.download = `comedy-bukhar-story.${extension}`;
  downloadLink.click();
  window.setTimeout(() => URL.revokeObjectURL(videoUrl), 2000);
  exportButton.style.display = "block";
}

exportButton.addEventListener("click", beginVideoExport);

function animateSpeech() {
  draw();
  if (isSpeaking || isRajeshSpeaking)
    animationFrame = requestAnimationFrame(animateSpeech);
}

function chooseMaleVoice() {
  const voices = speechSynthesis.getVoices();
  const hindiVoices = voices.filter((voice) =>
    voice.lang.toLowerCase().startsWith("hi"),
  );
  return (
    hindiVoices.find((voice) => /male|madhur|hemant/i.test(voice.name)) ||
    hindiVoices[0] ||
    voices.find((voice) => /male|madhur|hemant/i.test(voice.name)) ||
    null
  );
}

function speakRajeshReply() {
  const utterance = new SpeechSynthesisUtterance(rajeshSpokenDialogue);
  activeUtterance = utterance;
  utterance.lang = "hi-IN";
  // A quick, low, full-volume delivery makes the question sound forceful.
  utterance.rate = 1.08;
  utterance.pitch = 0.72;
  utterance.volume = 1;
  utterance.voice = chooseMaleVoice();

  utterance.onstart = () => {
    isRajeshSpeaking = true;
    setMusicLevel(0.035);
    speakButton.textContent = "■ Rajesh is replying…";
    animateSpeech();
  };
  utterance.onend = () => {
    if (activeUtterance !== utterance) return;
    isRajeshSpeaking = false;
    showPunchlineReaction = true;
    sunglassesRevealStart = performance.now();
    activeUtterance = null;
    cancelAnimationFrame(animationFrame);
    speakButton.textContent = "↻ Play Conversation Again";
    finishFunnyMusic();
    animatePunchlineReaction();
    endingTimer = window.setTimeout(startOutro, 2800);
  };
  utterance.onerror = () => {
    if (activeUtterance !== utterance) return;
    isRajeshSpeaking = false;
    activeUtterance = null;
    cancelAnimationFrame(animationFrame);
    stopFunnyMusic();
    speakButton.textContent = "Try Again";
    speakButton.style.display = "block";
    draw();
  };
  speechSynthesis.speak(utterance);
}

function speakDialogue() {
  if (!("speechSynthesis" in window)) {
    speakButton.textContent = "Speech is not supported";
    speakButton.disabled = true;
    return;
  }

  speechSynthesis.cancel();
  cancelAnimationFrame(animationFrame);
  if (endingTimer) clearTimeout(endingTimer);
  const leavingIntro = scenePhase === "intro";
  scenePhase = "main";
  outroAlpha = 0;
  introAlpha = leavingIntro ? 1 : 0;
  speakButton.style.display = "none";
  if (leavingIntro) fadeIntroCard();
  startFunnyMusic();
  setMusicLevel(0.045);
  isSpeaking = false;
  isRajeshSpeaking = false;
  showPunchlineReaction = false;
  sunglassesRevealStart = 0;

  const questionUtterance = new SpeechSynthesisUtterance(rahulQuestion);
  const factUtterance = new SpeechSynthesisUtterance(rahulFact);
  const maleVoice = chooseMaleVoice();

  questionUtterance.lang = factUtterance.lang = "hi-IN";
  questionUtterance.voice = factUtterance.voice = maleVoice;

  // A slower pace and raised pitch give the opening a clear question contour.
  questionUtterance.rate = 0.86;
  questionUtterance.pitch = 1.12;

  // Rahul shifts back to a warmer setup voice for the explanation.
  factUtterance.rate = 0.94;
  factUtterance.pitch = 0.9;

  activeUtterance = questionUtterance;
  questionUtterance.onstart = () => {
    isSpeaking = true;
    setMusicLevel(0.035);
    speakButton.textContent = "Rahul is asking...";
    animateSpeech();
  };

  questionUtterance.onend = () => {
    if (activeUtterance !== questionUtterance) return;
    activeUtterance = factUtterance;
    speakButton.textContent = "Rahul is explaining...";
    window.setTimeout(() => {
      if (activeUtterance === factUtterance)
        speechSynthesis.speak(factUtterance);
    }, 170);
  };

  factUtterance.onend = () => {
    if (activeUtterance !== factUtterance) return;
    isSpeaking = false;
    activeUtterance = null;
    cancelAnimationFrame(animationFrame);
    speakButton.textContent = "Rajesh is about to reply...";
    draw();
    // A short beat keeps the response natural without feeling delayed.
    window.setTimeout(speakRajeshReply, 280);
  };

  const handleRahulError = () => {
    isSpeaking = false;
    activeUtterance = null;
    cancelAnimationFrame(animationFrame);
    stopFunnyMusic();
    speakButton.textContent = "Try Again";
    speakButton.style.display = "block";
    draw();
  };
  questionUtterance.onerror = handleRahulError;
  factUtterance.onerror = handleRahulError;

  // Let the playful music register briefly before the first spoken word.
  window.setTimeout(
    () => {
      if (activeUtterance === questionUtterance)
        speechSynthesis.speak(questionUtterance);
    },
    leavingIntro ? 650 : 220,
  );
}

speakButton.addEventListener("click", speakDialogue);

function fadeIntroCard() {
  const startTime = performance.now();
  function fadeIntro(now) {
    introAlpha = Math.max(0, 1 - (now - startTime) / 520);
    draw();
    if (introAlpha > 0) requestAnimationFrame(fadeIntro);
  }
  requestAnimationFrame(fadeIntro);
}

function startOutro() {
  scenePhase = "outro";
  const startTime = performance.now();
  function fadeOutro(now) {
    outroAlpha = Math.min(1, (now - startTime) / 1100);
    draw();
    if (outroAlpha < 1) {
      animationFrame = requestAnimationFrame(fadeOutro);
    } else {
      speakButton.textContent = "↻ Replay Story";
      speakButton.style.display = "block";
      requestAnimationFrame(animateOutroCard);
      if (isExporting) window.setTimeout(stopVideoExport, 1800);
    }
  }
  animationFrame = requestAnimationFrame(fadeOutro);
}

function animatePunchlineReaction() {
  draw();
  if (
    showPunchlineReaction &&
    performance.now() - sunglassesRevealStart < 950
  ) {
    requestAnimationFrame(animatePunchlineReaction);
  }
}

function animateIntroCard() {
  if (scenePhase !== "intro") return;
  draw();
  requestAnimationFrame(animateIntroCard);
}

function animateOutroCard() {
  if (scenePhase !== "outro" || outroAlpha < 1) return;
  draw();
  requestAnimationFrame(animateOutroCard);
}

function drawIntroCard(alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const time = performance.now() / 1000;
  const shade = ctx.createLinearGradient(0, 0, 0, H);
  shade.addColorStop(0, "rgba(13,35,62,.92)");
  shade.addColorStop(1, "rgba(35,89,77,.94)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);

  // Orbiting dots and stars keep the title card lively.
  for (let i = 0; i < 16; i++) {
    const angle = time * (i % 2 ? 0.5 : -0.4) + i * 0.82;
    const x = W / 2 + Math.cos(angle) * (300 + (i % 3) * 28);
    const y = 315 + Math.sin(angle * 1.35) * (180 + (i % 4) * 14);
    oval(
      x,
      y,
      i % 3 === 0 ? 7 : 4,
      i % 3 === 0 ? 7 : 4,
      i % 2 ? "#ffd65a" : "#bde8ff",
    );
  }

  ctx.textAlign = "center";

  // The Comedy Bukhar brand logo floats and gently rocks into attention.
  if (brandLogo.complete && brandLogo.naturalWidth) {
    const logoSize = 330 + Math.sin(time * 2.6) * 9;
    ctx.save();
    ctx.translate(W / 2, 258 + Math.sin(time * 2) * 7);
    ctx.rotate(Math.sin(time * 1.5) * 0.025);
    ctx.drawImage(brandLogo, -logoSize / 2, -logoSize / 2, logoSize, logoSize);
    ctx.restore();
  } else {
    ctx.fillStyle = "#ffd65a";
    ctx.font = "900 76px system-ui, sans-serif";
    ctx.fillText("Comedy Bukhar", W / 2, 285);
  }

  ctx.fillStyle = "white";
  ctx.font = "600 30px system-ui, sans-serif";
  ctx.fillText("A Funny Story", W / 2, 462 + Math.sin(time * 2 + 1) * 4);
  ctx.strokeStyle = "#ffd65a";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(420, 492);
  ctx.lineTo(680, 492);
  ctx.stroke();
  ctx.restore();
}

function drawOutroCard(alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const time = performance.now() / 1000;
  ctx.fillStyle = "rgba(12,20,32,.94)";
  ctx.fillRect(0, 0, W, H);
  // Rising confetti gives the ending card a celebratory motion.
  const colors = ["#ffd65a", "#70bce7", "#db2d30", "#7ed063"];
  for (let i = 0; i < 22; i++) {
    const x = (i * 83 + Math.sin(time + i) * 25) % W;
    const y = H - ((time * (35 + (i % 4) * 9) + i * 71) % (H + 80));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time * 2 + i);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd65a";
  ctx.font = `900 ${70 + Math.sin(time * 2.8) * 3}px system-ui, sans-serif`;
  ctx.fillText("Thanks for watching!", W / 2, 345 + Math.sin(time * 2) * 5);
  ctx.restore();
}

const W = 1100;
const H = 680;
const TAU = Math.PI * 2;
const INK = "#080808";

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

function oval(x, y, rx, ry, fill, stroke = null, width = 7) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  shape(fill, width, stroke);
}

function line(width = 7) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function cloud(x, y, s) {
  ctx.fillStyle = "rgba(255,255,255,.82)";
  ctx.beginPath();
  ctx.arc(x, y, 34 * s, Math.PI, 0);
  ctx.arc(x + 42 * s, y - 18 * s, 46 * s, Math.PI, 0);
  ctx.arc(x + 93 * s, y, 34 * s, Math.PI, 0);
  ctx.lineTo(x + 127 * s, y + 27 * s);
  ctx.lineTo(x - 34 * s, y + 27 * s);
  ctx.closePath();
  ctx.fill();
}

function speechBubble() {
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,.94)";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(392, 94);
  ctx.bezierCurveTo(392, 37, 438, 14, 552, 14);
  ctx.bezierCurveTo(670, 14, 715, 39, 715, 96);
  ctx.bezierCurveTo(715, 146, 673, 166, 562, 166);
  if (isRajeshSpeaking) {
    ctx.lineTo(653, 195);
    ctx.lineTo(642, 162);
  } else {
    ctx.lineTo(523, 194);
    ctx.lineTo(529, 164);
  }
  ctx.bezierCurveTo(432, 160, 392, 139, 392, 94);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#222";
  ctx.font = "600 16px 'Noto Sans Devanagari', 'Mangal', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  wrapText(
    isRajeshSpeaking ? rajeshDialogue : dialogue,
    554,
    isRajeshSpeaking ? 84 : 61,
    280,
    25,
  );
  ctx.restore();
}

function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let lineText = "";
  for (const word of words) {
    const test = lineText ? `${lineText} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && lineText) {
      lines.push(lineText);
      lineText = word;
    } else {
      lineText = test;
    }
  }
  lines.push(lineText);
  lines.forEach((lineText, index) =>
    ctx.fillText(lineText, x, y + index * lineHeight),
  );
}

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#bde8ff");
  sky.addColorStop(0.7, "#eff9ff");
  sky.addColorStop(0.701, "#9bd86e");
  sky.addColorStop(1, "#65b64d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  oval(946, 94, 46, 46, "#ffd65a");
  cloud(85, 112, 0.8);
  cloud(665, 82, 0.65);

  // Distant bushes.
  ctx.fillStyle = "#50a94c";
  ctx.beginPath();
  ctx.moveTo(0, 488);
  for (let x = 0; x <= W; x += 65) {
    ctx.quadraticCurveTo(x + 32, 430 - (x % 130) / 5, x + 65, 488);
  }
  ctx.lineTo(W, 550);
  ctx.lineTo(0, 550);
  ctx.fill();

  // Walking path ties the characters together spatially.
  ctx.beginPath();
  ctx.moveTo(318, H);
  ctx.bezierCurveTo(420, 560, 690, 552, 820, H);
  ctx.closePath();
  ctx.fillStyle = "#efd39e";
  ctx.fill();
}

function drawRahul(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(0.018);

  oval(0, 502, 105, 16, "rgba(28,94,132,.35)");

  // Legs.
  ctx.beginPath();
  ctx.moveTo(-52, 410);
  ctx.lineTo(-50, 486);
  ctx.quadraticCurveTo(-30, 497, -12, 489);
  ctx.lineTo(-18, 412);
  shape("#fac18e");
  ctx.beginPath();
  ctx.moveTo(20, 410);
  ctx.lineTo(21, 486);
  ctx.quadraticCurveTo(43, 497, 61, 489);
  ctx.lineTo(54, 410);
  shape("#fac18e");

  // Rahul's outer hanging arm. His inward arm is raised near his face below.
  ctx.beginPath();
  ctx.moveTo(-79, 257);
  ctx.bezierCurveTo(-97, 302, -107, 364, -101, 393);
  ctx.bezierCurveTo(-97, 414, -77, 412, -76, 394);
  ctx.lineTo(-61, 300);
  shape("#fac18e");
  // Torso and sleeves.
  ctx.beginPath();
  ctx.moveTo(-70, 247);
  ctx.quadraticCurveTo(0, 218, 68, 248);
  ctx.lineTo(84, 302);
  ctx.lineTo(58, 315);
  ctx.lineTo(61, 373);
  ctx.quadraticCurveTo(0, 386, -63, 373);
  ctx.lineTo(-58, 315);
  ctx.lineTo(-86, 303);
  ctx.closePath();
  shape("#70bce7");

  // Shorts.
  ctx.beginPath();
  ctx.moveTo(-63, 369);
  ctx.quadraticCurveTo(0, 382, 62, 369);
  ctx.lineTo(59, 428);
  ctx.lineTo(13, 429);
  ctx.lineTo(10, 405);
  ctx.lineTo(-12, 408);
  ctx.lineTo(-14, 429);
  ctx.lineTo(-61, 426);
  ctx.closePath();
  shape("#db2d30");

  // Rahul's head gently nods while he speaks; the body remains still.
  ctx.save();
  if (isSpeaking && speechSynthesis.speaking) {
    const nod = Math.sin(performance.now() / 155);
    ctx.translate(0, 165);
    ctx.rotate(nod * 0.025);
    ctx.translate(0, -165 + Math.abs(nod) * 2);
  }

  // Ear and head.
  oval(-91, 152, 35, 38, "#fac18e", INK, 8);
  ctx.beginPath();
  ctx.moveTo(-69, 57);
  ctx.bezierCurveTo(-30, 13, 67, 19, 91, 71);
  ctx.bezierCurveTo(111, 113, 102, 211, 61, 239);
  ctx.bezierCurveTo(11, 274, -61, 244, -78, 199);
  ctx.bezierCurveTo(-91, 164, -90, 93, -69, 57);
  ctx.closePath();
  shape("#fac18e");

  // Hair.
  ctx.beginPath();
  ctx.moveTo(-80, 154);
  ctx.bezierCurveTo(-101, 77, -66, 30, -22, 14);
  ctx.bezierCurveTo(32, -29, 102, -17, 75, 10);
  ctx.bezierCurveTo(132, 2, 137, 55, 101, 61);
  ctx.bezierCurveTo(124, 82, 103, 107, 74, 84);
  ctx.bezierCurveTo(68, 112, 22, 108, -5, 78);
  ctx.bezierCurveTo(-29, 94, -56, 93, -69, 91);
  ctx.bezierCurveTo(-83, 117, -82, 139, -80, 154);
  ctx.closePath();
  shape("#171717", 8);

  // The punchline makes Rahul's hair stand up in jagged shocked tufts.
  if (showPunchlineReaction) {
    ctx.beginPath();
    ctx.moveTo(-52, 39);
    ctx.lineTo(-61, -28);
    ctx.lineTo(-27, 3);
    ctx.lineTo(-12, -61);
    ctx.lineTo(14, -8);
    ctx.lineTo(43, -66);
    ctx.lineTo(49, -4);
    ctx.lineTo(87, -44);
    ctx.lineTo(76, 25);
    ctx.bezierCurveTo(35, 10, -13, 15, -52, 39);
    ctx.closePath();
    shape("#171717", 8);
  }

  // Rahul's eyes expand dramatically when the punchline lands.
  if (showPunchlineReaction) {
    oval(10, 141, 32, 47, "white", INK, 7);
    oval(72, 142, 39, 50, "white", INK, 7);
    oval(22, 146, 12, 20, INK);
    oval(84, 147, 14, 22, INK);
    oval(18, 141, 5, 7, "white");
    oval(80, 141, 5, 7, "white");
    ctx.beginPath();
    ctx.moveTo(-15, 90);
    ctx.lineTo(-24, 70);
    ctx.moveTo(7, 82);
    ctx.lineTo(5, 59);
    ctx.moveTo(30, 82);
    ctx.lineTo(38, 61);
    line(6);
  } else {
    oval(13, 142, 27, 40, "white", INK, 6);
    oval(70, 143, 34, 43, "white", INK, 6);
    const eyeMove = isSpeaking ? Math.sin(performance.now() / 210) * 3 : 0;
    oval(24 + eyeMove, 146, 17, 31, INK);
    oval(82 + eyeMove, 146, 20, 34, INK);
    oval(30 + eyeMove, 136, 5, 8, "white");
    oval(88 + eyeMove, 136, 5, 8, "white");
  }

  // A small profile nose points clearly toward Rajesh.
  ctx.beginPath();
  ctx.moveTo(98, 164);
  ctx.quadraticCurveTo(116, 174, 98, 184);
  line(6);

  // Rahul's mouth alternates between open and closed during speech.
  const mouthOpen =
    isSpeaking &&
    speechSynthesis.speaking &&
    Math.sin(performance.now() / 75) > -0.15;
  if (showPunchlineReaction) {
    oval(67, 211, 16, 22, "#681b25", INK, 6);
  } else if (mouthOpen) {
    ctx.beginPath();
    ctx.moveTo(42, 201);
    ctx.quadraticCurveTo(68, 212, 91, 197);
    ctx.quadraticCurveTo(87, 228, 55, 230, 42, 201);
    ctx.closePath();
    shape("#681b25", 6);
    ctx.beginPath();
    ctx.moveTo(57, 220);
    ctx.quadraticCurveTo(71, 212, 84, 218);
    ctx.strokeStyle = "#ef7180";
    ctx.lineWidth = 7;
    ctx.stroke();
  } else {
    ctx.beginPath();
    // A short, nearly flat line reads clearly as a closed resting mouth.
    ctx.moveTo(53, 207);
    ctx.quadraticCurveTo(69, 211, 84, 205);
    line(6);
  }

  ctx.restore();

  // Raised hand makes the pose feel like confidential gossip.
  ctx.beginPath();
  ctx.moveTo(59, 314);
  ctx.bezierCurveTo(75, 288, 88, 259, 83, 230);
  ctx.bezierCurveTo(82, 218, 94, 212, 101, 223);
  ctx.bezierCurveTo(109, 244, 101, 282, 84, 320);
  ctx.closePath();
  shape("#fac18e", 8);
  ctx.beginPath();
  ctx.moveTo(84, 231);
  ctx.lineTo(102, 219);
  line(6);

  // Sound marks are visible only during actual audio playback.
  if (isSpeaking && speechSynthesis.speaking) {
    ctx.beginPath();
    ctx.moveTo(116, 188);
    ctx.lineTo(131, 179);
    ctx.moveTo(119, 204);
    ctx.lineTo(137, 205);
    line(5);
  }
  ctx.restore();
}

function drawRajesh(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(-0.018);

  oval(0, 497, 128, 13, "rgba(116,34,31,.3)");

  // Legs.
  ctx.beginPath();
  ctx.moveTo(-48, 405);
  ctx.lineTo(-49, 484);
  ctx.lineTo(-20, 484);
  line(11);
  ctx.beginPath();
  ctx.moveTo(53, 405);
  ctx.lineTo(54, 484);
  ctx.lineTo(82, 484);
  line(11);

  // Golden body.
  ctx.beginPath();
  ctx.moveTo(-139, 210);
  ctx.quadraticCurveTo(0, 177, 132, 214);
  ctx.bezierCurveTo(143, 279, 148, 374, 116, 403);
  ctx.bezierCurveTo(61, 431, -69, 426, -114, 399);
  ctx.bezierCurveTo(-142, 354, -148, 267, -139, 210);
  ctx.closePath();
  shape("#f2af24", 10);

  // Rajesh's outer hanging arm. His inward arm is raised near his face below.
  ctx.beginPath();
  ctx.moveTo(104, 289);
  ctx.bezierCurveTo(109, 330, 121, 372, 117, 391);
  ctx.bezierCurveTo(113, 409, 93, 405, 94, 390);
  line(10);

  // Rajesh gets a firmer, quicker head motion during his angry reply.
  ctx.save();
  if (isRajeshSpeaking && speechSynthesis.speaking) {
    const nod = Math.sin(performance.now() / 105);
    ctx.translate(0, 150);
    ctx.rotate(nod * 0.035);
    ctx.translate(0, -150 + Math.abs(nod) * 2);
  }

  // Head.
  ctx.beginPath();
  ctx.moveTo(-121, 207);
  ctx.bezierCurveTo(-143, 159, -137, 68, -91, 27);
  ctx.bezierCurveTo(-48, -12, 61, -11, 111, 19);
  ctx.bezierCurveTo(158, 48, 160, 170, 127, 220);
  ctx.bezierCurveTo(101, 260, 15, 257, -63, 244);
  ctx.closePath();
  shape("#f7efd3", 11);

  // Ear is on the outside (right), reinforcing that Rajesh faces left.
  ctx.beginPath();
  ctx.moveTo(124, 104);
  ctx.bezierCurveTo(164, 82, 193, 113, 190, 154);
  ctx.bezierCurveTo(187, 194, 157, 214, 123, 198);
  ctx.bezierCurveTo(109, 181, 110, 128, 124, 104);
  ctx.closePath();
  shape("#f7efd3", 11);
  ctx.beginPath();
  ctx.moveTo(160, 145);
  ctx.quadraticCurveTo(141, 146, 130, 161);
  ctx.moveTo(143, 155);
  ctx.lineTo(153, 171);
  line(8);

  // Hair strokes.
  ctx.beginPath();
  ctx.moveTo(-18, -6);
  ctx.lineTo(18, 31);
  ctx.moveTo(12, -12);
  ctx.lineTo(52, 34);
  ctx.moveTo(51, -4);
  ctx.lineTo(82, 29);
  line(9);

  // Three-quarter view facing left: the features cluster toward Rahul.
  oval(-68, 123, 17, 36, INK);
  oval(-17, 122, 14, 33, INK);
  const rajeshEyeMove = isRajeshSpeaking
    ? Math.sin(performance.now() / 145) * 3
    : 0;
  oval(-74 + rajeshEyeMove, 113, 5, 9, "white");
  oval(-22 + rajeshEyeMove, 112, 4, 8, "white");

  // Rajesh's tilted sunglasses appear after his punchline.
  if (showPunchlineReaction) {
    const revealElapsed = performance.now() - sunglassesRevealStart;
    const revealProgress = Math.min(1, Math.max(0, revealElapsed / 650));
    const easedReveal = 1 - Math.pow(1 - revealProgress, 3);
    const glassesScale = Math.max(0.04, easedReveal);
    ctx.save();
    ctx.translate(-44, 122);
    ctx.rotate(-0.1 - (1 - easedReveal) * 1.7);
    ctx.scale(glassesScale, glassesScale);
    ctx.globalAlpha = easedReveal;
    ctx.fillStyle = "#111";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(-51, -28, 47, 45, 10);
    ctx.roundRect(12, -28, 47, 45, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-4, -12);
    ctx.lineTo(12, -12);
    line(7);
    ctx.beginPath();
    ctx.moveTo(-48, -19);
    ctx.lineTo(-34, -24);
    ctx.moveTo(15, -19);
    ctx.lineTo(28, -24);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    // A small sparkle flashes after the glasses settle into place.
    if (revealProgress > 0.72) {
      const sparkle = Math.max(0, Math.sin((revealProgress - 0.72) * 11));
      ctx.beginPath();
      ctx.moveTo(32, 80 - sparkle * 12);
      ctx.lineTo(32, 86 + sparkle * 12);
      ctx.moveTo(29 - sparkle * 12, 83);
      ctx.lineTo(35 + sparkle * 12, 83);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 5;
      ctx.stroke();
    }
  }

  // Angry brows appear only for Rajesh's forceful reply.
  if (isRajeshSpeaking) {
    ctx.beginPath();
    ctx.moveTo(-92, 83);
    ctx.lineTo(-58, 100);
    ctx.moveTo(1, 83);
    ctx.lineTo(-27, 99);
    line(9);
  }

  // Rajesh's nose projects left, opposite Rahul's nose.
  ctx.beginPath();
  ctx.moveTo(-89, 143);
  ctx.quadraticCurveTo(-116, 153, -91, 166);
  ctx.quadraticCurveTo(-72, 172, -61, 159);
  ctx.closePath();
  shape("#ffd676", 8);

  // Rajesh talks only during his reply, then returns to a closed mouth.
  const rajeshMouthOpen =
    isRajeshSpeaking &&
    speechSynthesis.speaking &&
    Math.sin(performance.now() / 82) > -0.15;
  ctx.beginPath();
  if (showPunchlineReaction) {
    ctx.moveTo(-70, 194);
    ctx.quadraticCurveTo(-51, 211, -29, 190);
    line(8);
  } else if (rajeshMouthOpen) {
    ctx.moveTo(-73, 190);
    ctx.quadraticCurveTo(-53, 201, -32, 188);
    ctx.quadraticCurveTo(-36, 214, -64, 215, -73, 190);
    ctx.closePath();
    shape("#641a23", 7);
  } else {
    ctx.moveTo(-69, 198);
    ctx.quadraticCurveTo(-53, 202, -38, 196);
    line(7);
  }

  // Inward hand gesture: Rajesh reacts to the story.
  ctx.beginPath();
  ctx.moveTo(-83, 292);
  ctx.bezierCurveTo(-69, 274, -56, 249, -59, 224);
  ctx.bezierCurveTo(-60, 211, -47, 205, -40, 216);
  ctx.bezierCurveTo(-31, 235, -43, 276, -61, 309);
  ctx.closePath();
  shape("#f7efd3", 8);
  ctx.beginPath();
  ctx.moveTo(-59, 224);
  ctx.lineTo(-42, 211);
  line(6);

  if (isRajeshSpeaking && speechSynthesis.speaking) {
    ctx.beginPath();
    ctx.moveTo(-83, 174);
    ctx.lineTo(-105, 159);
    ctx.moveTo(-87, 192);
    ctx.lineTo(-113, 192);
    ctx.moveTo(-82, 208);
    ctx.lineTo(-104, 220);
    line(7);
  }
  ctx.restore();
  ctx.restore();
}

function draw() {
  const scale = Math.min(canvas.width / W, canvas.height / H);
  const ox = (canvas.width - W * scale) / 2;
  const oy = (canvas.height - H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  drawBackground();
  if (scenePhase === "intro") {
    drawIntroCard(1);
    return;
  }
  if (isSpeaking || isRajeshSpeaking) speechBubble();
  drawRahul(330, 127, 0.93);
  drawRajesh(768, 145, 0.97);
  if (introAlpha > 0) drawIntroCard(introAlpha);
  if (scenePhase === "outro") drawOutroCard(outroAlpha);
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssWidth = Math.min(window.innerWidth - 20, 1200);
  const cssHeight = Math.min(window.innerHeight - 76, (cssWidth * H) / W);
  const fittedWidth = (cssHeight * W) / H;
  canvas.style.width = `${fittedWidth}px`;
  canvas.style.height = `${cssHeight}px`;
  canvas.width = Math.round(fittedWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  draw();
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(animateIntroCard);
