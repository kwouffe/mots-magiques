/**
 * SoundEngine — Kid-friendly Web Audio API synthesizer + French Web Speech reader.
 * Zero external audio assets needed; responds instantly to every key and click.
 */

// Happy C-major pentatonic scale frequencies (C5 to E6)
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.voiceEnabled = true;
    this.frenchVoice = null;
    this.initVoices();
  }

  ensureContext() {
    if (!this.soundEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  initVoices() {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      this.frenchVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('fr') && v.localService) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('fr')) ||
        null;
    };
    pick();
    window.speechSynthesis.addEventListener?.('voiceschanged', pick);
  }

  setSoundEnabled(enabled) {
    this.soundEnabled = enabled;
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = enabled;
    if (!enabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  /** Speaks the child's typed word aloud in French if enabled */
  speakWord(text) {
    if (!this.voiceEnabled || !('speechSynthesis' in window)) return;
    const clean = text.trim();
    if (!clean) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'fr-FR';
      if (this.frenchVoice) utter.voice = this.frenchVoice;
      utter.rate = 0.94;
      utter.pitch = 1.12;
      utter.volume = 0.9;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on restricted browsers
    }
  }

  playTone(freq, { type = 'sine', startOffset = 0, duration = 0.18, volume = 0.16, slideTo = null } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Playful marimba chime on each typed letter */
  playKeyNote(index = 0) {
    const freq = PENTATONIC[index % PENTATONIC.length];
    this.playTone(freq, { type: 'triangle', duration: 0.22, volume: 0.17 });
    this.playTone(freq * 2, { type: 'sine', duration: 0.09, volume: 0.05 });
  }

  playSpace() {
    this.playTone(392, { type: 'sine', duration: 0.1, volume: 0.1, slideTo: 440 });
  }

  playBackspace() {
    this.playTone(460, { type: 'sine', duration: 0.12, volume: 0.12, slideTo: 240 });
  }

  playBubblePop() {
    this.playTone(340, { type: 'sine', duration: 0.09, volume: 0.16, slideTo: 920 });
  }

  playSparkleClick() {
    const base = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    this.playTone(base, { type: 'sine', duration: 0.12, volume: 0.09, slideTo: base * 1.25 });
  }

  playCloudRain() {
    [784, 880, 1046.5, 1174.66, 1318.5].forEach((f, idx) => {
      this.playTone(f, { type: 'sine', startOffset: idx * 0.055, duration: 0.15, volume: 0.09 });
    });
  }

  playDayNight(toNight) {
    const notes = toNight ? [659.25, 523.25, 392.0] : [392.0, 523.25, 659.25, 783.99];
    notes.forEach((f, idx) => {
      this.playTone(f, { type: 'triangle', startOffset: idx * 0.08, duration: 0.25, volume: 0.13 });
    });
  }

  /** Unique playful sound effects for the 6 funny animals */
  playAnimal(id) {
    switch (id) {
      case 'cow':
        // Friendly goofy moo glide
        this.playTone(175, { type: 'sawtooth', duration: 0.55, volume: 0.09, slideTo: 122 });
        this.playTone(350, { type: 'triangle', duration: 0.5, volume: 0.07, slideTo: 245 });
        break;
      case 'frog':
        // Double bouncy ribbit croak
        this.playTone(210, { type: 'sawtooth', startOffset: 0, duration: 0.12, volume: 0.1, slideTo: 420 });
        this.playTone(230, { type: 'sawtooth', startOffset: 0.17, duration: 0.16, volume: 0.1, slideTo: 480 });
        break;
      case 'duck':
        // Nasal cheerful quack-quack
        this.playTone(580, { type: 'square', startOffset: 0, duration: 0.1, volume: 0.07, slideTo: 360 });
        this.playTone(610, { type: 'square', startOffset: 0.14, duration: 0.12, volume: 0.07, slideTo: 340 });
        break;
      case 'cat':
        // Rising-then-falling playful meow
        this.playTone(540, { type: 'triangle', startOffset: 0, duration: 0.16, volume: 0.14, slideTo: 840 });
        this.playTone(840, { type: 'triangle', startOffset: 0.15, duration: 0.26, volume: 0.13, slideTo: 460 });
        break;
      case 'sheep':
        // Vibrato bouncy baa
        [0, 0.08, 0.16, 0.24].forEach((offset, i) => {
          this.playTone(310 + (i % 2 === 0 ? 35 : -20), {
            type: 'sawtooth',
            startOffset: offset,
            duration: 0.09,
            volume: 0.07,
          });
        });
        break;
      case 'owl':
        // Warm cozy hoo-hoooo
        this.playTone(460, { type: 'sine', startOffset: 0, duration: 0.16, volume: 0.16, slideTo: 410 });
        this.playTone(430, { type: 'sine', startOffset: 0.22, duration: 0.36, volume: 0.16, slideTo: 340 });
        break;
      default:
        this.playSparkleClick();
    }
  }

  /** Fun sound signatures for each of the 10 word-departure animations */
  playLaunch(animId) {
    switch (animId) {
      case 'rocket':
        this.playTone(140, { type: 'sawtooth', duration: 0.9, volume: 0.1, slideTo: 680 });
        this.playTone(280, { type: 'triangle', startOffset: 0.35, duration: 0.6, volume: 0.1, slideTo: 1120 });
        break;
      case 'balloons':
        [523, 659, 784, 1046].forEach((f, idx) => {
          this.playTone(f, { type: 'sine', startOffset: idx * 0.09, duration: 0.26, volume: 0.12, slideTo: f * 1.15 });
        });
        break;
      case 'spring':
        this.playTone(180, { type: 'triangle', duration: 0.36, volume: 0.18, slideTo: 740 });
        this.playTone(240, { type: 'sine', startOffset: 0.18, duration: 0.28, volume: 0.12, slideTo: 880 });
        break;
      case 'bubbles':
        [440, 587, 740, 987].forEach((f, idx) => {
          this.playTone(f, { type: 'sine', startOffset: idx * 0.08, duration: 0.14, volume: 0.12, slideTo: f * 1.45 });
        });
        break;
      case 'train':
        // Classic happy two-tone train whistle
        this.playTone(587.33, { type: 'triangle', startOffset: 0, duration: 0.22, volume: 0.13 });
        this.playTone(739.99, { type: 'triangle', startOffset: 0, duration: 0.22, volume: 0.11 });
        this.playTone(587.33, { type: 'triangle', startOffset: 0.28, duration: 0.32, volume: 0.13 });
        this.playTone(739.99, { type: 'triangle', startOffset: 0.28, duration: 0.32, volume: 0.11 });
        break;
      case 'fireworks':
        this.playTone(320, { type: 'sine', duration: 0.3, volume: 0.12, slideTo: 1200 });
        [784, 987, 1174, 1567].forEach((f, idx) => {
          this.playTone(f, { type: 'triangle', startOffset: 0.34 + idx * 0.05, duration: 0.28, volume: 0.13 });
        });
        break;
      case 'helicopters':
        for (let i = 0; i < 6; i++) {
          this.playTone(260 + i * 55, { type: 'triangle', startOffset: i * 0.08, duration: 0.09, volume: 0.1 });
        }
        break;
      case 'birds':
        [987, 1318, 1174, 1567].forEach((f, idx) => {
          this.playTone(f, { type: 'sine', startOffset: idx * 0.09, duration: 0.12, volume: 0.12, slideTo: f * 1.2 });
        });
        break;
      case 'walk':
        [392, 493.88, 587.33, 493.88, 659.25].forEach((f, idx) => {
          this.playTone(f, { type: 'triangle', startOffset: idx * 0.11, duration: 0.11, volume: 0.14 });
        });
        break;
      case 'ufo':
        for (let i = 0; i < 7; i++) {
          const f = i % 2 === 0 ? 520 + i * 40 : 780 + i * 35;
          this.playTone(f, { type: 'sine', startOffset: i * 0.09, duration: 0.12, volume: 0.11 });
        }
        break;
      default:
        this.playKeyNote(4);
    }
  }
}
