export { sfxr } from "./sfxr.js";
export type {
  AudioPlayback,
  GenerateOptions,
  Params,
  Preset,
  Sfxr,
  SoundDefinition,
  SoundEffect,
  SoundParameters,
  SoundWave,
  SynthParameters,
  WebAudioPlayback
} from "./sfxr.js";

declare const jsfxr: typeof import("./sfxr.js");

export { jsfxr };
export default jsfxr;
