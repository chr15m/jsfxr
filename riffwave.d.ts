declare class RIFFWAVE {
  constructor(data?: number[]);
  data: number[];
  wav: number[];
  dataURI: string;
  header: {
    chunkId: number[];
    chunkSize: number;
    format: number[];
    subChunk1Id: number[];
    subChunk1Size: number;
    audioFormat: number;
    numChannels: number;
    sampleRate: number;
    byteRate: number;
    blockAlign: number;
    bitsPerSample: number;
    subChunk2Id: number[];
    subChunk2Size: number;
  };
  Make(data?: number[]): void;
}

export = RIFFWAVE;
