(() => {
  const subtitle = document.querySelector('#subtitle');
  const speaker = document.querySelector('#speaker');
  const playButton = document.querySelector('#play-joke');
  let runId = 0;

  const dialogue = [
    {
      who: 'wife',
      text: 'आज मैंने पेपर में पढ़ा कि शराब पीने से लीवर खराब हो जाता है, बंद कर दो प्लीज़!',
      listener: 'neutral',
      requesting: true,
      shockAfter: 'बंद कर दो',
      pause: 650
    },
    {
      who: 'husband',
      text: 'तुम कहती हो तो कर देता हूँ!',
      listener: 'happy',
      pause: 550
    },
    {
      who: 'wife',
      text: 'कितने अच्छे हो तुम?',
      listener: 'neutral',
      happySpeaking: true,
      afterGesture: 'phone',
      pause: 1500
    },
    {
      who: 'husband',
      text: 'हाँ, मैंने पेपर वाले से बात कर ली। कल से पेपर नहीं डालेगा!',
      listener: 'neutral',
      pause: 500,
      punchline: true
    }
  ];

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  function setFaces(active, listenerGesture = 'neutral') {
    if (active === 'husband') {
      jokesMan.setGesture('speaking');
      jokesWoman.setGesture(listenerGesture);
    } else {
      jokesWoman.setGesture('speaking');
      jokesMan.setGesture(listenerGesture);
    }
  }

  function say(item, token) {
    return new Promise(resolve => {
      let fallback;
      let reacted = false;
      const shock = () => {
        if (!reacted && token === runId) { reacted = true; jokesMan.setGesture('shocked'); }
      };
      const done = () => {
        clearTimeout(fallback);
        if (token === runId) {
          // Always close the speaker's mouth before starting a pause/reaction.
          if (item.who === 'husband') jokesMan.setGesture('neutral');
          else jokesWoman.setGesture('neutral');
          if (item.shockAfter) jokesMan.setGesture('neutral');
          resolve();
        }
      };
      if (item.who === 'husband') {
        characterVoices.speakMan(item.text, () => setFaces('husband', item.listener), done);
      } else if (item.requesting) {
        const boundaryAt = item.text.indexOf(item.shockAfter);
        characterVoices.speakWomanRequest(
          item.text,
          () => {
            setFaces('wife', 'neutral');
            // Fallback for browsers that do not emit speech boundary events.
            fallback = setTimeout(shock, 3900);
          },
          done,
          charIndex => { if (charIndex >= boundaryAt) shock(); }
        );
      } else {
        characterVoices.speakWoman(item.text, () => {
          setFaces('wife', item.listener);
          if (item.happySpeaking) jokesWoman.setGesture('happy-speaking');
        }, done);
      }
    });
  }

  async function playJoke() {
    const token = ++runId;
    characterVoices.stop();
    playButton.disabled = true;
    playButton.textContent = 'Playing…';
    jokesMan.setGesture('neutral');
    jokesWoman.setGesture('neutral');

    for (const item of dialogue) {
      if (token !== runId) return;
      speaker.textContent = item.who === 'husband' ? 'पति' : 'पत्नी';
      speaker.dataset.who = item.who;
      subtitle.textContent = item.text;
      await say(item, token);
      if (token !== runId) return;

      if (item.punchline) {
        jokesMan.setGesture('laughing');
        jokesWoman.setGesture('angry');
      } else if (item.afterGesture) {
        jokesMan.setGesture(item.afterGesture);
        jokesWoman.setGesture('neutral');
        speaker.textContent = 'कुछ देर बाद…';
        speaker.removeAttribute('data-who');
        subtitle.textContent = 'पति पेपर वाले को फ़ोन करता है…';
      } else {
        jokesMan.setGesture('neutral');
        jokesWoman.setGesture('neutral');
      }
      await wait(item.pause);
    }

    if (token !== runId) return;
    // Final locked reaction poses: neither character may remain in a speech state.
    jokesMan.setGesture('happy');
    jokesWoman.setGesture('angry');
    speaker.textContent = 'समाप्त';
    speaker.removeAttribute('data-who');
    subtitle.textContent = 'पेपर बंद हुआ, आदत नहीं!';
    playButton.disabled = false;
    playButton.textContent = 'Replay Joke';
  }

  playButton.addEventListener('click', playJoke);
  window.jokeConversation = { play: playJoke, dialogue };
})();
