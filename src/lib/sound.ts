import { readLocal } from "./local-store";

export const SOUND_KEY = "fourfold:sound";

const sounds = {
  select: [660],
  back: [330],
  clear: [523, 659, 784, 1047],
};

let context: AudioContext | undefined;

/** Plays a short square-wave tune if the player has turned sound on. */
export function playSound(name: keyof typeof sounds) {
  if (readLocal(SOUND_KEY) !== "on") return;
  context ??= new AudioContext();
  const start = context.currentTime;
  sounds[name].forEach((frequency, i) => {
    const oscillator = new OscillatorNode(context!, { type: "square", frequency });
    const gain = new GainNode(context!, { gain: 0.05 });
    oscillator.connect(gain).connect(context!.destination);
    oscillator.start(start + i * 0.1);
    oscillator.stop(start + i * 0.1 + 0.08);
  });
}
