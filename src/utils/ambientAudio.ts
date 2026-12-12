/**
 * Realistic Felt-Piano Web Audio Synthesizer.
 * Combines hammer-strike harmonics, dynamic string low-pass decay,
 * subtle dual-string chorus detuning, human velocity/timing variation,
 * and a warm room impulse convolver reverb to play an expressive solo piano piece.
 */

interface PianoNoteEvent {
  midi: number;
  beat: number;
  durationBeats: number;
  velocity: number;
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Tender 16-bar nostalgic felt-piano composition in F Major / D Minor (72 BPM feel)
const PIANO_SCORE: PianoNoteEvent[] = [
  // Bar 1-2: Fmaj9
  { midi: 53, beat: 0, durationBeats: 3.8, velocity: 0.55 },
  { midi: 60, beat: 0.5, durationBeats: 3.2, velocity: 0.45 },
  { midi: 64, beat: 1.0, durationBeats: 2.8, velocity: 0.48 },
  { midi: 69, beat: 1.5, durationBeats: 2.2, velocity: 0.65 },
  { midi: 72, beat: 2.5, durationBeats: 1.8, velocity: 0.68 },
  { midi: 74, beat: 3.5, durationBeats: 1.5, velocity: 0.62 },
  // Bar 2
  { midi: 53, beat: 4, durationBeats: 3.8, velocity: 0.52 },
  { midi: 60, beat: 4.5, durationBeats: 3.0, velocity: 0.44 },
  { midi: 65, beat: 5.0, durationBeats: 2.5, velocity: 0.46 },
  { midi: 72, beat: 5.5, durationBeats: 2.5, velocity: 0.66 },
  { midi: 69, beat: 7.0, durationBeats: 1.4, velocity: 0.55 },

  // Bar 3-4: Dm9
  { midi: 50, beat: 8, durationBeats: 3.8, velocity: 0.56 },
  { midi: 57, beat: 8.5, durationBeats: 3.2, velocity: 0.44 },
  { midi: 64, beat: 9.0, durationBeats: 2.8, velocity: 0.48 },
  { midi: 69, beat: 9.5, durationBeats: 2.4, velocity: 0.64 },
  { midi: 72, beat: 10.5, durationBeats: 1.6, velocity: 0.62 },
  { midi: 76, beat: 11.25, durationBeats: 1.6, velocity: 0.7 },
  // Bar 4
  { midi: 50, beat: 12, durationBeats: 3.8, velocity: 0.52 },
  { midi: 57, beat: 12.5, durationBeats: 3.0, velocity: 0.42 },
  { midi: 65, beat: 13.0, durationBeats: 2.6, velocity: 0.46 },
  { midi: 74, beat: 13.5, durationBeats: 2.5, velocity: 0.66 },
  { midi: 72, beat: 15.0, durationBeats: 1.5, velocity: 0.54 },

  // Bar 5-6: Bbmaj7
  { midi: 46, beat: 16, durationBeats: 3.8, velocity: 0.58 },
  { midi: 53, beat: 16.5, durationBeats: 3.2, velocity: 0.45 },
  { midi: 62, beat: 17.0, durationBeats: 2.8, velocity: 0.48 },
  { midi: 69, beat: 17.5, durationBeats: 2.0, velocity: 0.68 },
  { midi: 70, beat: 18.5, durationBeats: 1.8, velocity: 0.66 },
  { midi: 74, beat: 19.5, durationBeats: 1.5, velocity: 0.72 },
  // Bar 6
  { midi: 46, beat: 20, durationBeats: 3.8, velocity: 0.52 },
  { midi: 53, beat: 20.5, durationBeats: 3.0, velocity: 0.42 },
  { midi: 62, beat: 21.0, durationBeats: 2.6, velocity: 0.46 },
  { midi: 72, beat: 21.5, durationBeats: 2.4, velocity: 0.64 },
  { midi: 69, beat: 23.0, durationBeats: 1.4, velocity: 0.55 },

  // Bar 7-8: C6 -> Csus4 -> C
  { midi: 48, beat: 24, durationBeats: 3.8, velocity: 0.55 },
  { midi: 55, beat: 24.5, durationBeats: 3.2, velocity: 0.44 },
  { midi: 64, beat: 25.0, durationBeats: 2.8, velocity: 0.46 },
  { midi: 69, beat: 25.5, durationBeats: 2.0, velocity: 0.62 },
  { midi: 67, beat: 26.75, durationBeats: 1.8, velocity: 0.58 },
  // Bar 8
  { midi: 48, beat: 28, durationBeats: 3.8, velocity: 0.52 },
  { midi: 55, beat: 28.5, durationBeats: 3.2, velocity: 0.42 },
  { midi: 60, beat: 29.0, durationBeats: 2.8, velocity: 0.45 },
  { midi: 65, beat: 29.5, durationBeats: 1.8, velocity: 0.58 },
  { midi: 64, beat: 30.75, durationBeats: 2.2, velocity: 0.56 },

  // Bar 9-10: Gentle upper-register answer (Am7 -> Dm7)
  { midi: 57, beat: 32, durationBeats: 3.8, velocity: 0.52 },
  { midi: 64, beat: 32.5, durationBeats: 3.0, velocity: 0.42 },
  { midi: 67, beat: 33.0, durationBeats: 2.6, velocity: 0.46 },
  { midi: 76, beat: 33.5, durationBeats: 2.0, velocity: 0.7 },
  { midi: 74, beat: 34.75, durationBeats: 1.8, velocity: 0.65 },
  { midi: 72, beat: 35.5, durationBeats: 1.5, velocity: 0.6 },
  // Bar 10
  { midi: 50, beat: 36, durationBeats: 3.8, velocity: 0.54 },
  { midi: 57, beat: 36.5, durationBeats: 3.0, velocity: 0.44 },
  { midi: 65, beat: 37.0, durationBeats: 2.6, velocity: 0.46 },
  { midi: 69, beat: 37.5, durationBeats: 2.6, velocity: 0.62 },
  { midi: 72, beat: 39.0, durationBeats: 1.5, velocity: 0.56 },

  // Bar 11-12: Gm9 -> C13 resolving home
  { midi: 43, beat: 40, durationBeats: 3.8, velocity: 0.56 },
  { midi: 55, beat: 40.5, durationBeats: 3.0, velocity: 0.42 },
  { midi: 62, beat: 41.0, durationBeats: 2.8, velocity: 0.46 },
  { midi: 65, beat: 41.5, durationBeats: 2.2, velocity: 0.62 },
  { midi: 70, beat: 42.5, durationBeats: 1.8, velocity: 0.66 },
  { midi: 69, beat: 43.5, durationBeats: 1.4, velocity: 0.58 },
  // Bar 12
  { midi: 48, beat: 44, durationBeats: 3.8, velocity: 0.54 },
  { midi: 55, beat: 44.5, durationBeats: 3.2, velocity: 0.44 },
  { midi: 62, beat: 45.0, durationBeats: 2.6, velocity: 0.46 },
  { midi: 67, beat: 45.5, durationBeats: 2.2, velocity: 0.58 },
  { midi: 64, beat: 47.0, durationBeats: 1.8, velocity: 0.52 },
];

const TOTAL_BEATS = 48;
const BEAT_DURATION_SEC = 0.78; // ~77 BPM tender ballad tempo

class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private isPlaying = false;
  private currentBeat = 0;
  private nextBeatTime = 0;

  private createRoomImpulse(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 2.4);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const decay = Math.pow(1 - i / length, 2.8);
        data[i] = (Math.random() * 2 - 1) * decay * 0.42;
      }
    }
    return impulse;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.68;
      this.dryGain.connect(this.masterGain);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.42;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createRoomImpulse(this.ctx);
      this.wetGain.connect(this.reverbNode);
      this.reverbNode.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private playPianoKey(midi: number, startTime: number, durationSec: number, velocity: number) {
    if (!this.ctx || !this.dryGain || !this.wetGain) return;

    const freq = midiToHz(midi);
    const humanVel = velocity * (0.94 + Math.random() * 0.12);
    const jitter = (Math.random() - 0.5) * 0.012;
    const t0 = Math.max(this.ctx.currentTime, startTime + jitter);

    // Three partials to model warm upright felt piano strings
    const oscFund = this.ctx.createOscillator();
    const oscChorus = this.ctx.createOscillator();
    const oscHarm2 = this.ctx.createOscillator();
    const oscHarm3 = this.ctx.createOscillator();

    oscFund.type = 'triangle';
    oscFund.frequency.setValueAtTime(freq, t0);

    oscChorus.type = 'sine';
    oscChorus.frequency.setValueAtTime(freq * 1.0016, t0); // subtle acoustic string detune

    oscHarm2.type = 'sine';
    oscHarm2.frequency.setValueAtTime(freq * 2, t0);

    oscHarm3.type = 'sine';
    oscHarm3.frequency.setValueAtTime(freq * 3, t0);

    const gFund = this.ctx.createGain();
    const gChorus = this.ctx.createGain();
    const gHarm2 = this.ctx.createGain();
    const gHarm3 = this.ctx.createGain();

    gFund.gain.value = 0.58;
    gChorus.gain.value = 0.36;
    gHarm2.gain.value = 0.18;
    gHarm3.gain.value = 0.06;

    // Felt hammer dynamic lowpass filter: warm strike -> mellow sustain
    const bodyFilter = this.ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    const strikeCutoff = Math.min(3400, 950 + humanVel * 1900);
    bodyFilter.frequency.setValueAtTime(strikeCutoff, t0);
    bodyFilter.frequency.exponentialRampToValueAtTime(480, t0 + Math.min(durationSec, 2.2));
    bodyFilter.Q.value = 0.7;

    // Piano ADSR envelope
    const env = this.ctx.createGain();
    const peak = 0.22 * humanVel;
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(peak, t0 + 0.014); // soft felt hammer impact
    env.gain.exponentialRampToValueAtTime(peak * 0.42, t0 + 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec + 0.45);

    oscFund.connect(gFund).connect(bodyFilter);
    oscChorus.connect(gChorus).connect(bodyFilter);
    oscHarm2.connect(gHarm2).connect(bodyFilter);
    oscHarm3.connect(gHarm3).connect(bodyFilter);

    bodyFilter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.wetGain);

    const stopAt = t0 + durationSec + 0.55;
    oscFund.start(t0);
    oscChorus.start(t0);
    oscHarm2.start(t0);
    oscHarm3.start(t0);

    oscFund.stop(stopAt);
    oscChorus.stop(stopAt);
    oscHarm2.stop(stopAt);
    oscHarm3.stop(stopAt);
  }

  private scheduleLookahead() {
    if (!this.isPlaying || !this.ctx) return;

    const lookaheadSec = 0.35;
    while (this.nextBeatTime < this.ctx.currentTime + lookaheadSec) {
      const beatInLoop = this.currentBeat % TOTAL_BEATS;
      const matchingNotes = PIANO_SCORE.filter(
        (n) => Math.abs(n.beat - beatInLoop) < 0.01
      );

      for (const note of matchingNotes) {
        this.playPianoKey(
          note.midi,
          this.nextBeatTime,
          note.durationBeats * BEAT_DURATION_SEC,
          note.velocity
        );
      }

      this.currentBeat += 0.25;
      this.nextBeatTime += 0.25 * BEAT_DURATION_SEC;
    }
  }

  start() {
    if (this.isPlaying) return;
    this.ensureContext();
    if (!this.ctx) return;

    this.isPlaying = true;
    this.currentBeat = 0;
    this.nextBeatTime = this.ctx.currentTime + 0.06;
    this.scheduleLookahead();

    this.schedulerTimer = window.setInterval(() => {
      this.scheduleLookahead();
    }, 90);
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  playSoftChimeSequence() {
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.04;
    const arpeggioMidi = [65, 69, 72, 76, 77]; // Fmaj7 gentle piano arpeggio
    arpeggioMidi.forEach((midi, idx) => {
      this.playPianoKey(midi, now + idx * 0.28, 2.4, 0.58);
    });
  }
}

export const ambientSoundscape = new AmbientSoundscape();
