/// <reference lib="dom" />

import RIFFWAVE = require("./riffwave.js");

export type Preset =
  | "pickupCoin"
  | "laserShoot"
  | "explosion"
  | "powerUp"
  | "hitHurt"
  | "jump"
  | "blipSelect"
  | "synth"
  | "tone"
  | "click"
  | "random";

/** Parameters stored in a Base58 sound. */
export interface SynthParameters {
  wave_type: number;
  p_env_attack: number;
  p_env_sustain: number;
  p_env_punch: number;
  p_env_decay: number;
  p_base_freq: number;
  p_freq_limit: number;
  p_freq_ramp: number;
  p_freq_dramp: number;
  p_vib_strength: number;
  p_vib_speed: number;
  p_arp_mod: number;
  p_arp_speed: number;
  p_duty: number;
  p_duty_ramp: number;
  p_repeat_speed: number;
  p_pha_offset: number;
  p_pha_ramp: number;
  p_lpf_freq: number;
  p_lpf_ramp: number;
  p_lpf_resonance: number;
  p_hpf_freq: number;
  p_hpf_ramp: number;
}

/** A sound object, including the output settings omitted by Base58. */
export interface SoundParameters extends SynthParameters {
  oldParams?: boolean;
  sound_vol: number;
  sample_rate: number;
  sample_size: number;
}

export type SoundDefinition = SoundParameters | string;
export type GenerateOptions = Partial<
  Pick<SoundParameters, "sound_vol" | "sample_rate" | "sample_size">
>;

export interface Params extends SoundParameters {
  oldParams: boolean;
  toB58(): string;
  fromB58(encoded: string): this;
  fromJSON(parameters: Partial<SoundParameters>): this;
  pickupCoin(): this;
  laserShoot(): this;
  explosion(): this;
  powerUp(): this;
  hitHurt(): this;
  jump(): this;
  blipSelect(): this;
  synth(): this;
  tone(): this;
  click(): this;
  random(): this;
  mutate(): this;
}

export declare const Params: new () => Params;

export interface WebAudioPlayback {
  channels: AudioBufferSourceNode[];
  setVolume(volume: number): WebAudioPlayback;
  play(): AudioBufferSourceNode;
}

export type AudioPlayback = HTMLAudioElement | WebAudioPlayback;

export interface SoundWave extends RIFFWAVE {
  clipping: number;
  buffer: number[];
  getAudio(): AudioPlayback;
}

export declare class SoundEffect {
  constructor(sound: SoundDefinition);
  parameters: SoundParameters;
  sampleRate: number;
  bitsPerChannel: number;
  init(parameters: SoundParameters): void;
  initForRepeat(): void;
  getRawBuffer(): { buffer: number[]; normalized: number[]; clipped: number };
  generate(): SoundWave;
}

export interface Sfxr {
  generate(algorithm: Preset, options?: GenerateOptions): Params;
  toBuffer(sound: SoundDefinition): number[];
  toWebAudio(
    sound: SoundDefinition,
    context: BaseAudioContext
  ): AudioBufferSourceNode;
  toWebAudio(
    sound: SoundDefinition,
    context?: BaseAudioContext | null
  ): AudioBufferSourceNode | undefined;
  toWave(sound: SoundDefinition): SoundWave;
  toAudio(sound: SoundDefinition): AudioPlayback;
  play(sound: SoundDefinition): Promise<void> | AudioBufferSourceNode;
  b58encode(parameters: Partial<SoundParameters>): string;
  b58decode(encoded: string): SynthParameters;
}

export declare const sfxr: Sfxr;

type SliderParameter = Exclude<keyof SynthParameters, "wave_type"> | "sound_vol";

export declare const convert: {
  sliders: Record<SliderParameter, (value: number) => number>;
  domain: Record<SliderParameter, (value: number) => number>;
  sliders_inverse: Record<SliderParameter, (value: number) => number>;
  domain_inverse: Record<SliderParameter, (value: number) => number>;
  units: Record<SliderParameter, (value: number) => string>;
};

export declare const parameters: {
  order: (keyof SynthParameters)[];
  signed: (keyof SynthParameters)[];
};

export declare const waveforms: {
  SQUARE: 0;
  SAWTOOTH: 1;
  SINE: 2;
  NOISE: 3;
};
