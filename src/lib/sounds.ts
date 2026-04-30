type AnyAudioCtx = typeof AudioContext;
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (audioCtx) return audioCtx;
  try {
    const Ctx: AnyAudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: AnyAudioCtx }).webkitAudioContext;
    audioCtx = new Ctx();
  } catch {
    /* noop */
  }
  return audioCtx;
}

interface KeyOpts {
  freq?: number;
  dur?: number;
  gain?: number;
  type?: OscillatorType;
}

function playKey({ freq = 1800, dur = 0.04, gain = 0.06, type = "square" }: KeyOpts = {}) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 3500;
  osc.type = type;
  osc.frequency.value = freq + (Math.random() * 200 - 100);
  const t = ctx.currentTime;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const Sounds = {
  typing: () => playKey({ freq: 1700 + Math.random() * 400, dur: 0.035, gain: 0.05, type: "square" }),
  chatType: () => playKey({ freq: 2200 + Math.random() * 300, dur: 0.025, gain: 0.04, type: "triangle" }),
  send: () => {
    const ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") void ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    const t = ctx.currentTime;
    o.frequency.setValueAtTime(880, t);
    o.frequency.exponentialRampToValueAtTime(1760, t + 0.12);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.2);
  },
  click: () => playKey({ freq: 1200, dur: 0.03, gain: 0.05, type: "square" }),
};
