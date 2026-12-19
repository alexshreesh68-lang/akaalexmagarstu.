import {
  CacheStorage,
  DrumMachine,
  Reverb,
  Soundfont,
} from 'smplr';

export type InstrumentId =
  | 'acoustic-guitar'
  | 'grand-piano'
  | 'classical-tabla'
  | 'classical-violin'
  | 'bansuri-flute'
  | 'bass-guitar'
  | 'harmonium'
  | 'tenor-saxophone'
  | 'classical-sitar'
  | 'drum-kit'
  | 'electric-guitar';

export interface InstrumentVibeMeta {
  id: InstrumentId;
  label: string;
  vibeTag: string;
  bpm: number;
  loopBeats: number;
  notes: string[];
  soundfont?: string;
}

const NOTE_OFFSETS: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

/**
 * Pure scientific pitch parser (e.g. "A4" -> 440, "C#3" -> 138.59, "Eb4" -> 311.13).
 * Returns 0 for invalid input so callers fail safely without NaN audio params.
 */
export function noteToFrequency(note: string): number {
  const match = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(note.trim());
  if (!match) return 0;
  const letter = match[1].toUpperCase();
  const accidental = match[2];
  const octave = Number(match[3]);
  const base = NOTE_OFFSETS[letter];
  if (base === undefined || !Number.isFinite(octave)) return 0;
  const semitone = base + (accidental === '#' ? 1 : accidental === 'b' ? -1 : 0);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Metadata, real MusyngKite Soundfont instrument mappings, and melodic patterns
 * for every playable instrument across Alex Shreesh Studio.
 */
export const INSTRUMENT_VIBES: Record<InstrumentId, InstrumentVibeMeta> = {
  'acoustic-guitar': {
    id: 'acoustic-guitar',
    label: 'Acoustic Guitar',
    vibeTag: 'Real steel-string fingerstyle',
    bpm: 84,
    loopBeats: 8,
    notes: ['E3', 'B3', 'G4', 'E4', 'C3', 'G3', 'D4', 'G2', 'D3', 'A3', 'F#4'],
    soundfont: 'acoustic_guitar_steel',
  },
  'grand-piano': {
    id: 'grand-piano',
    label: 'Grand Piano',
    vibeTag: 'Real concert grand chords',
    bpm: 74,
    loopBeats: 8,
    notes: ['A2', 'E3', 'G3', 'B3', 'C4', 'F2', 'C3', 'A3', 'D4', 'E4', 'G2', 'D3', 'A4'],
    soundfont: 'acoustic_grand_piano',
  },
  'classical-tabla': {
    id: 'classical-tabla',
    label: 'Classical Tabla',
    vibeTag: 'Real Keherwa taal groove',
    bpm: 108,
    loopBeats: 8,
    notes: ['D5', 'C5', 'A4', 'G2', 'A2'],
    soundfont: 'melodic_tom',
  },
  'classical-violin': {
    id: 'classical-violin',
    label: 'Violin',
    vibeTag: 'Real solo studio violin',
    bpm: 68,
    loopBeats: 8,
    notes: ['D4', 'F4', 'A4', 'G4', 'Bb4', 'E4'],
    soundfont: 'violin',
  },
  'bansuri-flute': {
    id: 'bansuri-flute',
    label: 'Bansuri Flute',
    vibeTag: 'Real breathy flute melody',
    bpm: 72,
    loopBeats: 8,
    notes: ['G4', 'A4', 'B4', 'D5', 'E5'],
    soundfont: 'flute',
  },
  'bass-guitar': {
    id: 'bass-guitar',
    label: 'Bass Guitar',
    vibeTag: 'Real fingerstyle electric bass',
    bpm: 94,
    loopBeats: 8,
    notes: ['E2', 'G2', 'A2', 'B2', 'D2'],
    soundfont: 'electric_bass_finger',
  },
  harmonium: {
    id: 'harmonium',
    label: 'Harmonium',
    vibeTag: 'Real warm reed organ',
    bpm: 76,
    loopBeats: 8,
    notes: ['C3', 'G3', 'C4', 'D4', 'Eb4', 'F4', 'G4'],
    soundfont: 'reed_organ',
  },
  'tenor-saxophone': {
    id: 'tenor-saxophone',
    label: 'Saxophone',
    vibeTag: 'Real tenor sax phrasing',
    bpm: 78,
    loopBeats: 8,
    notes: ['F3', 'G3', 'Ab3', 'C4', 'Db4', 'Eb4'],
    soundfont: 'tenor_sax',
  },
  'classical-sitar': {
    id: 'classical-sitar',
    label: 'Sitar',
    vibeTag: 'Real classical sitar raga',
    bpm: 92,
    loopBeats: 8,
    notes: ['D3', 'A3', 'D4', 'E4', 'F#4', 'A4', 'B4'],
    soundfont: 'sitar',
  },
  'drum-kit': {
    id: 'drum-kit',
    label: 'Acoustic Drums',
    vibeTag: 'Real studio drum kit',
    bpm: 100,
    loopBeats: 8,
    notes: ['C2', 'D3', 'F#5'],
  },
  'electric-guitar': {
    id: 'electric-guitar',
    label: 'Electric Guitar',
    vibeTag: 'Real clean electric guitar',
    bpm: 86,
    loopBeats: 8,
    notes: ['E3', 'G3', 'B3', 'D4', 'A3', 'C4', 'E4', 'F#4', 'G4'],
    soundfont: 'electric_guitar_clean',
  },
};

function createNoiseBuffer(ctx: AudioContext, durationSec = 1.0): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

type SampledInstrument = ReturnType<typeof Soundfont> | ReturnType<typeof DrumMachine>;

/**
 * Real studio-sampled instrument playback engine powered by smplr (MusyngKite SoundFonts
 * + LM-2 studio DrumMachine + convolution Reverb), with automatic CacheStorage caching
 * and a graceful warm acoustic Web Audio fallback if a sample host is unreachable.
 */
class InstrumentAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ReturnType<typeof Reverb> | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private storage: ReturnType<typeof CacheStorage> | null = null;

  private loadedInstruments = new Map<InstrumentId, SampledInstrument>();
  private loadingPromises = new Map<InstrumentId, Promise<SampledInstrument | null>>();
  private tablaBayanFallback: ReturnType<typeof Soundfont> | null = null;

  private activeId: InstrumentId | null = null;
  private loadSeq = 0;
  private loopTimer: number | null = null;
  private activeNodes = new Set<AudioScheduledSourceNode>();

  private ensureContext(): {
    ctx: AudioContext;
    master: GainNode;
    noise: AudioBuffer;
  } | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.85;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 16;
      compressor.ratio.value = 3.0;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.16;

      master.connect(compressor);
      compressor.connect(ctx.destination);

      try {
        const reverb = Reverb(ctx);
        const reverbSend = ctx.createGain();
        reverbSend.gain.value = 0.16;
        master.connect(reverbSend);
        reverbSend.connect(reverb.input);
        reverb.connect(compressor);
        this.reverbNode = reverb;
      } catch {
        this.reverbNode = null;
      }

      try {
        this.storage = CacheStorage('alex-shreesh-studio-samples-v1');
      } catch {
        this.storage = null;
      }

      this.ctx = ctx;
      this.masterGain = master;
      this.noiseBuffer = createNoiseBuffer(ctx, 1.0);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return {
      ctx: this.ctx,
      master: this.masterGain!,
      noise: this.noiseBuffer!,
    };
  }

  private async loadSampledInstrument(
    id: InstrumentId,
    ctx: AudioContext,
    master: GainNode
  ): Promise<SampledInstrument | null> {
    const cached = this.loadedInstruments.get(id);
    if (cached) return cached;

    const pending = this.loadingPromises.get(id);
    if (pending) return pending;

    const promise = (async (): Promise<SampledInstrument | null> => {
      try {
        const meta = INSTRUMENT_VIBES[id];

        if (id === 'drum-kit') {
          const drums = DrumMachine(ctx, {
            instrument: 'LM-2',
            destination: master,
            volume: 105,
            storage: this.storage ?? undefined,
          });
          await drums.load;
          this.loadedInstruments.set(id, drums);
          return drums;
        }

        if (!meta.soundfont) return null;

        const sf = Soundfont(ctx, {
          instrument: meta.soundfont,
          kit: 'MusyngKite',
          destination: master,
          volume: id === 'grand-piano' || id === 'acoustic-guitar' ? 115 : 108,
          storage: this.storage ?? undefined,
          notesToLoad: { notes: meta.notes },
        });
        await sf.load;

        if (id === 'classical-tabla') {
          // Pair tuned real dayan percussion with real deep taiko bayan bass hit
          try {
            const bayan = Soundfont(ctx, {
              instrument: 'taiko_drum',
              kit: 'MusyngKite',
              destination: master,
              volume: 105,
              storage: this.storage ?? undefined,
              notesToLoad: { notes: ['G2', 'A2', 'C2'] },
            });
            await bayan.load;
            this.tablaBayanFallback = bayan;
          } catch {
            this.tablaBayanFallback = null;
          }
        }

        this.loadedInstruments.set(id, sf);
        return sf;
      } catch {
        return null;
      } finally {
        this.loadingPromises.delete(id);
      }
    })();

    this.loadingPromises.set(id, promise);
    return promise;
  }

  /**
   * Starts playing a real studio-sampled melodic vibe loop for the given instrument.
   * Calls `onLoadingChange(true)` while real soundfont samples load the first time,
   * then `onLoadingChange(false)` as soon as real playback begins.
   */
  async play(
    id: InstrumentId,
    onLoadingChange?: (loading: boolean) => void
  ): Promise<boolean> {
    this.stop();
    const env = this.ensureContext();
    if (!env) {
      onLoadingChange?.(false);
      return false;
    }

    const seq = ++this.loadSeq;
    this.activeId = id;

    const alreadyCached = this.loadedInstruments.has(id);
    if (!alreadyCached) onLoadingChange?.(true);

    const sampled = await this.loadSampledInstrument(id, env.ctx, env.master);

    // User stopped or switched instruments while loading
    if (this.loadSeq !== seq || this.activeId !== id) {
      onLoadingChange?.(false);
      return false;
    }

    onLoadingChange?.(false);

    const meta = INSTRUMENT_VIBES[id];
    const loopDurationSec = (60 / meta.bpm) * meta.loopBeats;

    const runCycle = () => {
      if (this.activeId !== id || this.loadSeq !== seq) return;
      const now = env.ctx.currentTime + 0.04;
      if (sampled) {
        this.scheduleSampledCycle(id, sampled, now, loopDurationSec, env);
      } else {
        this.scheduleFallbackCycle(id, now, loopDurationSec, env);
      }
      this.loopTimer = window.setTimeout(
        runCycle,
        Math.max(400, loopDurationSec * 1000)
      );
    };

    runCycle();
    return true;
  }

  stop() {
    this.activeId = null;
    this.loadSeq += 1;

    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }

    for (const inst of this.loadedInstruments.values()) {
      try {
        inst.stop();
      } catch {
        // Ignore already-stopped voices
      }
    }

    if (this.tablaBayanFallback) {
      try {
        this.tablaBayanFallback.stop();
      } catch {
        // Ignore
      }
    }

    if (this.ctx) {
      const now = this.ctx.currentTime;
      for (const node of Array.from(this.activeNodes)) {
        try {
          node.stop(now + 0.02);
        } catch {
          // Already stopped
        }
      }
      this.activeNodes.clear();
    }
  }

  dispose() {
    this.stop();
    this.loadedInstruments.clear();
    this.tablaBayanFallback = null;
    this.reverbNode = null;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.noiseBuffer = null;
    }
  }

  private scheduleSampledCycle(
    id: InstrumentId,
    inst: SampledInstrument,
    start: number,
    loopDur: number,
    env: { ctx: AudioContext; master: GainNode; noise: AudioBuffer }
  ) {
    const beat = loopDur / 8;

    if (id === 'drum-kit') {
      const dm = inst as ReturnType<typeof DrumMachine>;
      const names = dm.getSampleNames();
      const pick = (regex: RegExp, fallback: string) =>
        names.find((n) => regex.test(n)) ?? fallback;

      const kick = pick(/kick|bd/i, 'kick');
      const snare = pick(/snare|sd/i, 'snare');
      const hihatClosed = pick(/hh|hihat.*c|closed|ch/i, 'hh');
      const hihatOpen = pick(/oh|hihat.*o|open/i, hihatClosed);

      for (let i = 0; i < 8; i += 1) {
        const t = start + i * beat;
        dm.start({ note: i === 6 ? hihatOpen : hihatClosed, time: t, velocity: i % 2 === 0 ? 84 : 68 });
        dm.start({ note: hihatClosed, time: t + beat * 0.5, velocity: 58 });

        if (i === 0 || i === 4) dm.start({ note: kick, time: t, velocity: 118 });
        if (i === 2) dm.start({ note: kick, time: t + beat * 0.5, velocity: 92 });
        if (i === 6) dm.start({ note: kick, time: t + beat * 0.5, velocity: 100 });
        if (i === 2 || i === 6) dm.start({ note: snare, time: t, velocity: 110 });
      }
      return;
    }

    const sf = inst as ReturnType<typeof Soundfont>;

    switch (id) {
      case 'acoustic-guitar': {
        // Real steel-string acoustic guitar fingerpicking (Em7 -> Cadd9 -> G -> D)
        const pattern: Array<{ n: string; vel: number; dur: number }> = [
          { n: 'E3', vel: 106, dur: beat * 1.9 },
          { n: 'B3', vel: 86, dur: beat * 1.5 },
          { n: 'G4', vel: 94, dur: beat * 1.5 },
          { n: 'E4', vel: 82, dur: beat * 1.2 },
          { n: 'C3', vel: 104, dur: beat * 1.9 },
          { n: 'G3', vel: 86, dur: beat * 1.5 },
          { n: 'E4', vel: 92, dur: beat * 1.5 },
          { n: 'D4', vel: 84, dur: beat * 1.2 },
          { n: 'G2', vel: 108, dur: beat * 1.9 },
          { n: 'D3', vel: 84, dur: beat * 1.5 },
          { n: 'B3', vel: 94, dur: beat * 1.5 },
          { n: 'G3', vel: 80, dur: beat * 1.2 },
          { n: 'D3', vel: 104, dur: beat * 1.9 },
          { n: 'A3', vel: 86, dur: beat * 1.5 },
          { n: 'F#4', vel: 96, dur: beat * 1.5 },
          { n: 'E4', vel: 82, dur: beat * 1.3 },
        ];
        pattern.forEach((p, i) => {
          sf.start({
            note: p.n,
            time: start + i * (beat * 0.5),
            duration: p.dur,
            velocity: p.vel,
          });
        });
        break;
      }

      case 'grand-piano': {
        // Real Acoustic Grand Piano expressive studio progression (Am9 -> Fmaj7 -> Cmaj9 -> G6)
        const chords: Array<{ notes: string[]; at: number; dur: number }> = [
          { notes: ['A2', 'E3', 'G3', 'B3', 'C4'], at: 0, dur: beat * 2.2 },
          { notes: ['F2', 'C3', 'E3', 'A3', 'C4'], at: beat * 2, dur: beat * 2.2 },
          { notes: ['C3', 'G3', 'B3', 'D4', 'E4'], at: beat * 4, dur: beat * 2.2 },
          { notes: ['G2', 'D3', 'A3', 'B3', 'E4'], at: beat * 6, dur: beat * 2.3 },
        ];
        for (const c of chords) {
          c.notes.forEach((n, idx) => {
            sf.start({
              note: n,
              time: start + c.at + idx * 0.04,
              duration: c.dur,
              velocity: idx === 0 ? 104 : 78 + (idx % 2) * 8,
            });
          });
        }
        break;
      }

      case 'classical-tabla': {
        // Keherwa 8-beat cycle: Dha Ge Na Ti | Na Ka Dhi Na
        const steps = [
          { at: 0, bayan: true, dayan: 'D5', vel: 112 },
          { at: 1, bayan: true, dayan: null, vel: 96 },
          { at: 2, bayan: false, dayan: 'D5', vel: 88 },
          { at: 3, bayan: false, dayan: 'C5', vel: 78 },
          { at: 4, bayan: false, dayan: 'D5', vel: 86 },
          { at: 5, bayan: false, dayan: 'A4', vel: 76 },
          { at: 6, bayan: true, dayan: 'D5', vel: 108 },
          { at: 7, bayan: false, dayan: 'C5', vel: 82 },
        ];
        for (const step of steps) {
          const t = start + step.at * beat;
          if (step.bayan) {
            if (this.tablaBayanFallback) {
              this.tablaBayanFallback.start({
                note: step.at === 6 ? 'A2' : 'G2',
                time: t,
                duration: 0.45,
                velocity: step.vel,
              });
            }
            this.playTablaBayanLayer(env, t, 0.24);
          }
          if (step.dayan) {
            sf.start({
              note: step.dayan,
              time: t,
              duration: step.at === 0 || step.at === 6 ? 0.34 : 0.16,
              velocity: step.vel,
            });
            this.playTablaSlapTransient(env, noteToFrequency(step.dayan), t, 0.14);
          }
        }
        break;
      }

      case 'classical-violin': {
        const phrase: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'D4', at: 0, dur: beat * 1.45, vel: 92 },
          { n: 'F4', at: beat * 1.35, dur: beat * 1.15, vel: 96 },
          { n: 'A4', at: beat * 2.4, dur: beat * 1.75, vel: 104 },
          { n: 'G4', at: beat * 4.0, dur: beat * 0.9, vel: 90 },
          { n: 'Bb4', at: beat * 4.8, dur: beat * 1.25, vel: 100 },
          { n: 'A4', at: beat * 5.9, dur: beat * 1.1, vel: 92 },
          { n: 'F4', at: beat * 6.9, dur: beat * 1.2, vel: 88 },
        ];
        for (const p of phrase) {
          sf.start({ note: p.n, time: start + p.at, duration: p.dur, velocity: p.vel });
        }
        break;
      }

      case 'bansuri-flute': {
        const phrase: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'G4', at: 0, dur: beat * 1.2, vel: 92 },
          { n: 'A4', at: beat * 1.15, dur: beat * 0.45, vel: 80 },
          { n: 'B4', at: beat * 1.55, dur: beat * 0.85, vel: 96 },
          { n: 'D5', at: beat * 2.35, dur: beat * 1.85, vel: 104 },
          { n: 'E5', at: beat * 4.15, dur: beat * 0.95, vel: 98 },
          { n: 'D5', at: beat * 5.05, dur: beat * 1.05, vel: 92 },
          { n: 'B4', at: beat * 6.05, dur: beat * 0.95, vel: 88 },
          { n: 'A4', at: beat * 6.95, dur: beat * 1.15, vel: 84 },
        ];
        for (const p of phrase) {
          sf.start({ note: p.n, time: start + p.at, duration: p.dur, velocity: p.vel });
        }
        break;
      }

      case 'bass-guitar': {
        const groove: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'E2', at: 0, dur: beat * 0.95, vel: 112 },
          { n: 'E2', at: beat * 1.5, dur: beat * 0.45, vel: 86 },
          { n: 'G2', at: beat * 2, dur: beat * 0.85, vel: 104 },
          { n: 'A2', at: beat * 3, dur: beat * 0.85, vel: 102 },
          { n: 'B2', at: beat * 4, dur: beat * 1.1, vel: 112 },
          { n: 'A2', at: beat * 5.5, dur: beat * 0.5, vel: 86 },
          { n: 'G2', at: beat * 6, dur: beat * 0.9, vel: 100 },
          { n: 'D2', at: beat * 7, dur: beat * 0.85, vel: 106 },
        ];
        for (const g of groove) {
          sf.start({ note: g.n, time: start + g.at, duration: g.dur, velocity: g.vel });
        }
        break;
      }

      case 'harmonium': {
        // Real reed organ drone + expressive devotional melody
        sf.start({ note: 'C3', time: start, duration: loopDur + 0.1, velocity: 74 });
        sf.start({ note: 'G3', time: start, duration: loopDur + 0.1, velocity: 62 });
        const melody: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'C4', at: 0, dur: beat * 1.6, vel: 92 },
          { n: 'Eb4', at: beat * 1.5, dur: beat * 1.2, vel: 94 },
          { n: 'G4', at: beat * 2.6, dur: beat * 1.8, vel: 98 },
          { n: 'F4', at: beat * 4.3, dur: beat * 1.1, vel: 90 },
          { n: 'Eb4', at: beat * 5.3, dur: beat * 1.2, vel: 92 },
          { n: 'D4', at: beat * 6.4, dur: beat * 0.9, vel: 88 },
          { n: 'C4', at: beat * 7.2, dur: beat * 0.95, vel: 86 },
        ];
        for (const m of melody) {
          sf.start({ note: m.n, time: start + m.at, duration: m.dur, velocity: m.vel });
        }
        break;
      }

      case 'tenor-saxophone': {
        const phrase: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'F3', at: 0, dur: beat * 1.1, vel: 98 },
          { n: 'Ab3', at: beat * 1.1, dur: beat * 0.9, vel: 94 },
          { n: 'C4', at: beat * 2.0, dur: beat * 1.7, vel: 108 },
          { n: 'Eb4', at: beat * 3.85, dur: beat * 0.9, vel: 102 },
          { n: 'Db4', at: beat * 4.75, dur: beat * 0.85, vel: 96 },
          { n: 'C4', at: beat * 5.6, dur: beat * 1.15, vel: 98 },
          { n: 'Ab3', at: beat * 6.75, dur: beat * 1.15, vel: 92 },
        ];
        for (const p of phrase) {
          sf.start({ note: p.n, time: start + p.at, duration: p.dur, velocity: p.vel });
        }
        break;
      }

      case 'classical-sitar': {
        sf.start({ note: 'D3', time: start, duration: loopDur * 0.92, velocity: 78 });
        sf.start({ note: 'A3', time: start + beat * 4, duration: beat * 4, velocity: 72 });
        const phrase: Array<{ n: string; at: number; vel: number }> = [
          { n: 'D4', at: 0, vel: 102 },
          { n: 'E4', at: beat * 1, vel: 94 },
          { n: 'F#4', at: beat * 2, vel: 106 },
          { n: 'A4', at: beat * 3.1, vel: 108 },
          { n: 'B4', at: beat * 4.1, vel: 102 },
          { n: 'A4', at: beat * 5.2, vel: 96 },
          { n: 'F#4', at: beat * 6.1, vel: 98 },
          { n: 'D4', at: beat * 7.0, vel: 92 },
        ];
        for (const p of phrase) {
          sf.start({ note: p.n, time: start + p.at, duration: 1.55, velocity: p.vel });
        }
        break;
      }

      case 'electric-guitar': {
        const notes: Array<{ n: string; at: number; dur: number; vel: number }> = [
          { n: 'E3', at: 0, dur: beat * 1.4, vel: 98 },
          { n: 'G3', at: 0.03, dur: beat * 1.4, vel: 90 },
          { n: 'B3', at: 0.06, dur: beat * 1.4, vel: 90 },
          { n: 'D4', at: beat * 1.1, dur: beat * 0.9, vel: 102 },
          { n: 'E4', at: beat * 2.0, dur: beat * 1.3, vel: 108 },
          { n: 'A3', at: beat * 3.5, dur: beat * 1.2, vel: 94 },
          { n: 'C4', at: beat * 3.53, dur: beat * 1.2, vel: 88 },
          { n: 'G4', at: beat * 4.5, dur: beat * 1.1, vel: 106 },
          { n: 'F#4', at: beat * 5.6, dur: beat * 0.9, vel: 100 },
          { n: 'E4', at: beat * 6.5, dur: beat * 0.85, vel: 98 },
          { n: 'B3', at: beat * 7.25, dur: beat * 0.95, vel: 92 },
        ];
        for (const n of notes) {
          sf.start({ note: n.n, time: start + n.at, duration: n.dur, velocity: n.vel });
        }
        break;
      }
    }
  }

  private playTablaBayanLayer(
    env: { ctx: AudioContext; master: GainNode },
    time: number,
    amp: number
  ) {
    const { ctx, master } = env;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(98, time);
    osc.frequency.exponentialRampToValueAtTime(132, time + 0.06);
    osc.frequency.exponentialRampToValueAtTime(74, time + 0.36);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(amp, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.42);

    osc.connect(gain);
    gain.connect(master);
    this.track(osc);
    osc.start(time);
    osc.stop(time + 0.44);
  }

  private playTablaSlapTransient(
    env: { ctx: AudioContext; master: GainNode; noise: AudioBuffer },
    freq: number,
    time: number,
    amp: number
  ) {
    if (!freq) return;
    const { ctx, master, noise } = env;
    const slap = ctx.createBufferSource();
    slap.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq * 2.1;
    bp.Q.value = 3.2;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(amp, time);
    sg.gain.exponentialRampToValueAtTime(0.0008, time + 0.042);

    slap.connect(bp);
    bp.connect(sg);
    sg.connect(master);
    this.track(slap);
    slap.start(time);
    slap.stop(time + 0.055);
  }

  private track(node: AudioScheduledSourceNode) {
    this.activeNodes.add(node);
    node.onended = () => {
      this.activeNodes.delete(node);
    };
  }

  // Graceful offline fallback if CDN samples are unreachable
  private scheduleFallbackCycle(
    id: InstrumentId,
    start: number,
    loopDur: number,
    env: { ctx: AudioContext; master: GainNode; noise: AudioBuffer }
  ) {
    const meta = INSTRUMENT_VIBES[id];
    const beat = loopDur / 8;
    const { ctx, master } = env;

    if (id === 'drum-kit' || id === 'classical-tabla') {
      for (let i = 0; i < 8; i += 1) {
        const t = start + i * beat;
        if (i === 0 || i === 4 || i === 6) {
          this.playTablaBayanLayer(env, t, 0.34);
        }
        if (i % 2 === 1 || i === 0) {
          this.playTablaSlapTransient(env, 587, t, 0.22);
        }
      }
      return;
    }

    meta.notes.slice(0, 8).forEach((note, i) => {
      const freq = noteToFrequency(note);
      if (!freq) return;
      const t = start + i * beat;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + beat * 0.95);
      osc.connect(gain);
      gain.connect(master);
      this.track(osc);
      osc.start(t);
      osc.stop(t + beat);
    });
  }
}

export const instrumentAudioEngine = new InstrumentAudioEngine();
