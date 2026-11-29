let audioCtx = null;
let unlocked = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass({ latencyHint: 'interactive' });
  }
  return audioCtx;
}

// Pre-warm and unlock Web Audio on the first user gesture so Submit triggers with zero delay
function unlockAudio() {
  if (unlocked) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
    unlocked = true;
  } catch {
    // Ignore
  }
}

if (typeof window !== 'undefined') {
  const events = ['pointerdown', 'touchstart', 'keydown'];
  const onFirstGesture = () => {
    unlockAudio();
    events.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true));
  };
  events.forEach((ev) =>
    window.addEventListener(ev, onFirstGesture, { capture: true, passive: true })
  );
}

function scheduleTone(ctx, { freq, type = 'sine', start, duration, gain, harmonicGainRatio = 0 }) {
  const now = ctx.currentTime;
  const t0 = now + start;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);

  gainNode.gain.setValueAtTime(0.0001, t0);
  gainNode.gain.linearRampToValueAtTime(gain, t0 + 0.003);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(t0);
  osc.stop(t0 + duration + 0.015);

  if (harmonicGainRatio > 0) {
    const harmonic = ctx.createOscillator();
    const harmonicGain = ctx.createGain();

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, t0);

    harmonicGain.gain.setValueAtTime(0.0001, t0);
    harmonicGain.gain.linearRampToValueAtTime(gain * harmonicGainRatio, t0 + 0.003);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.7);

    harmonic.connect(harmonicGain);
    harmonicGain.connect(ctx.destination);

    harmonic.start(t0);
    harmonic.stop(t0 + duration + 0.015);
  }
}

function playNotes(notes) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const trigger = () => {
      notes.forEach((n) => scheduleTone(ctx, n));
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  } catch {
    // Ignore audio errors if blocked by browser
  }
}

export function playSuccessDing() {
  playNotes([
    { freq: 1046.5, type: 'sine', start: 0, duration: 0.22, gain: 0.55, harmonicGainRatio: 0.2 },
    { freq: 1318.5, type: 'sine', start: 0.075, duration: 0.4, gain: 0.62, harmonicGainRatio: 0.2 }
  ]);
}

export function playWrongSound() {
  playNotes([
    { freq: 320, type: 'triangle', start: 0, duration: 0.14, gain: 0.28 },
    { freq: 230, type: 'triangle', start: 0.095, duration: 0.26, gain: 0.24 }
  ]);
}
