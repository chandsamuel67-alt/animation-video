(() => {
  const synth = window.speechSynthesis;
  let voices = [];

  const refreshVoices = () => { voices = synth ? synth.getVoices() : []; };
  refreshVoices();
  if (synth) synth.addEventListener('voiceschanged', refreshVoices);

  function indianVoice(kind) {
    const female = /female|swara|heera|kalpana|lekha|neerja|priya|aditi|kavya|shruti|veena|ananya|google.*हिन्दी/i;
    const male = /male|hemant|madhur|ravi|amit|raj|arjun|vikram|kunal|rohan/i;
    if (kind === 'man') {
      const indian = voices.filter(v => /^(hi|en-IN|bn|gu|kn|ml|mr|pa|ta|te)(-|_)/i.test(v.lang));
      return indian.find(v => /male|hemant|madhur|ravi|amit|raj|arjun|vikram/i.test(v.name))
        || indian.find(v => /^hi[-_]/i.test(v.lang))
        || indian.find(v => /^en[-_]IN/i.test(v.lang))
        || voices.find(v => /^en[-_]/i.test(v.lang))
        || voices[0];
    }
    const candidates = voices.map(voice => {
      let score = 0;
      const name = voice.name || '';
      const lang = (voice.lang || '').replace('_','-');
      if (/^hi-IN$/i.test(lang)) score += 80;
      else if (/^en-IN$/i.test(lang)) score += 55;
      else if (/^(bn|gu|kn|ml|mr|pa|ta|te)-IN$/i.test(lang)) score += 25;
      if (kind === 'woman' && female.test(name)) score += 100;
      if (kind === 'woman' && male.test(name)) score -= 150;
      if (/natural|neural|premium|enhanced|online/i.test(name)) score += 20;
      if (voice.localService) score += 3;
      return { voice, score };
    }).sort((a,b) => b.score-a.score);
    return candidates[0]?.score > 0 ? candidates[0].voice : voices[0];
  }

  function speak(kind, text, onStart, onEnd, delivery = 'comic', onBoundary) {
    if (!synth || !window.SpeechSynthesisUtterance) return false;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const selected = indianVoice(kind);
    if (selected) { utterance.voice = selected; utterance.lang = selected.lang; }
    else utterance.lang = 'hi-IN';

    // Contrasting comic deliveries while keeping speech understandable.
    utterance.pitch = kind === 'man' ? .72 : delivery === 'requesting' ? 1.08 : 1.14;
    utterance.rate = kind === 'man' ? 1.12 : delivery === 'requesting' ? .94 : 1.02;
    utterance.volume = 1;
    utterance.onstart = () => onStart?.();
    utterance.onboundary = event => onBoundary?.(event.charIndex, event.name);
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    synth.speak(utterance);
    return true;
  }

  const lines = {
    man: 'अरे भाई, मज़ाक अपनी जगह है, लेकिन समोसा अपनी जगह!',
    woman: 'वाह जी वाह! आपकी बातें सुनकर तो चाय भी हँस पड़ी!'
  };

  window.characterVoices = {
    speakMan(text = lines.man, onStart, onEnd) { return speak('man', text, onStart, onEnd); },
    speakWoman(text = lines.woman, onStart, onEnd) { return speak('woman', text, onStart, onEnd); },
    speakWomanRequest(text, onStart, onEnd, onBoundary) { return speak('woman', text, onStart, onEnd, 'requesting', onBoundary); },
    stop() { synth?.cancel(); },
    lines
  };
})();
