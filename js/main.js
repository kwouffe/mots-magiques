/**
 * Mots Magiques — Main Game Orchestrator
 * Full-screen French kids' typing & mouse playground.
 */

import { SoundEngine } from './sound.js';
import { ParticleEngine } from './particles.js';
import { WordLauncher } from './animations.js';
import { WorldController } from './animals.js';

// Vibrant, storybook-curated candy tile palettes [bg, shadow]
const TILE_PALETTES = [
  ['#FF595E', '#D13B40'],
  ['#FF9F1C', '#CC7600'],
  ['#2EC4B6', '#1F968B'],
  ['#38BDF8', '#158FC4'],
  ['#8AC926', '#669918'],
  ['#FF7AA2', '#D44D77'],
  ['#6366F1', '#4346C4'],
  ['#F59E0B', '#C27803'],
];

const MAX_WORD_LENGTH = 24;

class MotsMagiquesApp {
  constructor() {
    this.letters = [];
    this.isUpperCase = true;
    this.toastTimer = null;

    // DOM references
    this.worldEl = document.getElementById('game-world');
    this.captureInput = document.getElementById('capture-input');
    this.wordDisplay = document.getElementById('word-display');
    this.wordCaret = document.getElementById('word-caret');
    this.welcomeHint = document.getElementById('welcome-hint');
    this.wordActions = document.getElementById('word-actions');
    this.launchBtn = document.getElementById('launch-btn');
    this.clearBtn = document.getElementById('clear-btn');
    this.flyingLayer = document.getElementById('flying-layer');
    this.toastEl = document.getElementById('animation-toast');

    this.btnCase = document.getElementById('btn-case');
    this.btnVoice = document.getElementById('btn-voice');
    this.btnSound = document.getElementById('btn-sound');
    this.btnFullscreen = document.getElementById('btn-fullscreen');

    // Subsystems
    this.sound = new SoundEngine();
    this.particles = new ParticleEngine(document.getElementById('fx-canvas'));
    this.launcher = new WordLauncher({
      flyingLayer: this.flyingLayer,
      particles: this.particles,
      sound: this.sound,
      onAnnounce: (label) => this.showToast(label),
    });
    this.world = new WorldController({
      animalsLayer: document.getElementById('animals-layer'),
      cloudsLayer: document.getElementById('clouds-layer'),
      nightStarsEl: document.getElementById('night-stars'),
      celestialBtn: document.getElementById('celestial-btn'),
      butterflyBtn: document.getElementById('butterfly-btn'),
      particles: this.particles,
      sound: this.sound,
    });

    this.bindEvents();
    this.focusInputSilently();
  }

  focusInputSilently() {
    try {
      this.captureInput.focus({ preventScroll: true });
    } catch {
      this.captureInput.focus();
    }
  }

  showToast(text) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('is-visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
    }, 1850);
  }

  /** Renders a newly typed character as a huge tactile 3D letter tile */
  addCharacter(char) {
    if (this.letters.length >= MAX_WORD_LENGTH) {
      // Gentle bounce nudge if word is full
      this.wordDisplay.animate(
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(-8px)' },
          { transform: 'translateX(8px)' },
          { transform: 'translateX(0)' },
        ],
        { duration: 240, easing: 'ease-in-out' }
      );
      return;
    }

    const index = this.letters.length;
    const isSpace = char === ' ';
    const [bg, shadow] = TILE_PALETTES[index % TILE_PALETTES.length];
    const rot = isSpace ? 0 : ((index % 2 === 0 ? 1 : -1) * (2 + (index % 3) * 1.4));

    const tile = document.createElement('span');
    tile.className = isSpace ? 'letter-tile is-space' : 'letter-tile';
    tile.textContent = isSpace ? '' : char;
    tile.style.setProperty('--tile-bg', bg);
    tile.style.setProperty('--tile-shadow', shadow);
    tile.style.setProperty('--tile-rot', `${rot}deg`);

    // Clicking a letter tile gives it a joyful little sparkle jump!
    tile.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      const rect = tile.getBoundingClientRect();
      this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 10,
        speed: 4.5,
      });
      this.sound.playKeyNote(index);
      tile.animate(
        [
          { transform: `rotate(${rot}deg) scale(1)` },
          { transform: `rotate(0deg) translateY(-16px) scale(1.16)` },
          { transform: `rotate(${rot}deg) scale(1)` },
        ],
        { duration: 340, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
      );
      this.focusInputSilently();
    });

    this.wordDisplay.insertBefore(tile, this.wordCaret);
    this.letters.push({ char, el: tile });

    this.updateStageState();

    // Sparkle burst right at the new letter's position!
    requestAnimationFrame(() => {
      const rect = tile.getBoundingClientRect();
      if (!isSpace) {
        this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
          count: 9,
          speed: 3.8,
          colors: [bg, '#FFE066', '#FFFFFF'],
        });
        this.sound.playKeyNote(index);
      } else {
        this.sound.playSpace();
      }
    });
  }

  removeLastCharacter() {
    if (this.letters.length === 0) return;
    const removed = this.letters.pop();
    const rect = removed.el.getBoundingClientRect();
    this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
      count: 6,
      speed: 2.8,
      colors: ['#FFFFFF', '#FFE066'],
    });
    removed.el.classList.add('is-removing');
    setTimeout(() => removed.el.remove(), 210);
    this.sound.playBackspace();
    this.updateStageState();
  }

  clearWord() {
    if (this.letters.length === 0) return;
    while (this.letters.length > 0) {
      const item = this.letters.pop();
      item.el.remove();
    }
    this.captureInput.value = '';
    this.sound.playBackspace();
    this.updateStageState();
  }

  /** Launches the current word with a hilarious random animation! */
  launchCurrentWord() {
    if (this.letters.length === 0) return;
    const rawWord = this.letters.map((l) => l.char).join('');
    const tileEls = this.letters.map((l) => l.el);

    if (rawWord.trim().length > 0) {
      this.sound.speakWord(rawWord);
    }

    // Trigger random fun departure animation using exact on-screen tile positions
    this.launcher.launch(tileEls);

    // Immediately free the stage so the child can write the next word right away!
    tileEls.forEach((el) => el.remove());
    this.letters = [];
    this.captureInput.value = '';
    this.updateStageState();
    this.focusInputSilently();
  }

  updateStageState() {
    const count = this.letters.length;
    const hasNonSpace = this.letters.some((l) => l.char !== ' ');

    if (count > 0) {
      this.welcomeHint.classList.add('is-hidden');
    }

    this.wordActions.classList.toggle('is-hidden', !hasNonSpace);
    this.wordDisplay.classList.toggle('is-long', count >= 9 && count < 15);
    this.wordDisplay.classList.toggle('is-extra-long', count >= 15);
  }

  bindEvents() {
    // 1. Mouse movement magic (sparkles + animals' eyes + butterfly)
    window.addEventListener('pointermove', (ev) => {
      this.particles.onMouseMove(ev.clientX, ev.clientY);
      this.world.onMouseMove(ev.clientX, ev.clientY);
    });

    // 2. Clicking anywhere in the sky/meadow makes cheerful sparkles & keeps keyboard ready
    this.worldEl.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('button, .bubble-wrapper, .letter-tile')) {
        // Re-focus hidden input on next frame so clicking animals/HUD never steals typing
        requestAnimationFrame(() => this.focusInputSilently());
        return;
      }
      this.particles.burst(ev.clientX, ev.clientY, { count: 11, speed: 4.4 });
      this.sound.playSparkleClick();
      this.focusInputSilently();
    });

    // Clicking the word stage or hint also opens virtual keyboard on tablets
    this.wordDisplay.addEventListener('pointerdown', () => this.focusInputSilently());
    this.welcomeHint.addEventListener('pointerdown', () => this.focusInputSilently());

    // 3. Seamless keyboard typing (handles French accents, dead keys, and Enter)
    this.captureInput.addEventListener('input', () => {
      const value = this.captureInput.value;
      if (!value) return;
      this.captureInput.value = '';
      for (const ch of value) {
        if (/^[\p{L}\p{N}\s'!\-?.,]$/u.test(ch)) {
          this.addCharacter(ch);
        }
      }
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;

      if (ev.key === 'Enter') {
        ev.preventDefault();
        this.launchCurrentWord();
        return;
      }

      if (ev.key === 'Backspace') {
        ev.preventDefault();
        this.removeLastCharacter();
        return;
      }

      if (ev.key === 'Escape') {
        ev.preventDefault();
        this.clearWord();
        return;
      }

      // If focus drifted onto a HUD button or animal, capture this key once and
      // restore input focus on the next animation frame so it never double-fires!
      if (document.activeElement !== this.captureInput) {
        if (ev.key.length === 1 && /^[\p{L}\p{N}\s'!\-?.,]$/u.test(ev.key)) {
          ev.preventDefault();
          this.addCharacter(ev.key);
          this.captureInput.value = '';
          requestAnimationFrame(() => this.focusInputSilently());
        } else if (ev.key === 'Dead') {
          this.focusInputSilently();
        }
      }
    });

    // 4. Launch & Clear buttons
    this.launchBtn.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      this.launchCurrentWord();
    });

    this.clearBtn.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      this.clearWord();
      this.focusInputSilently();
    });

    // 5. Minimal HUD buttons
    this.btnCase.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      this.isUpperCase = !this.isUpperCase;
      document.body.classList.toggle('case-upper', this.isUpperCase);
      document.body.classList.toggle('case-lower', !this.isUpperCase);
      this.btnCase.setAttribute('aria-pressed', String(this.isUpperCase));
      this.btnCase.querySelector('.hud-text').textContent = this.isUpperCase ? 'ABC' : 'abc';
      this.sound.playKeyNote(this.isUpperCase ? 4 : 2);
      this.focusInputSilently();
    });

    this.btnVoice.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      const next = !this.sound.voiceEnabled;
      this.sound.setVoiceEnabled(next);
      this.btnVoice.classList.toggle('is-active', next);
      this.btnVoice.setAttribute('aria-pressed', String(next));
      this.sound.playKeyNote(next ? 5 : 1);
      this.focusInputSilently();
    });

    this.btnSound.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      const next = !this.sound.soundEnabled;
      this.sound.setSoundEnabled(next);
      this.btnSound.classList.toggle('is-active', next);
      this.btnSound.setAttribute('aria-pressed', String(next));
      if (next) this.sound.playKeyNote(6);
      this.focusInputSilently();
    });

    this.btnFullscreen.addEventListener('pointerdown', async (ev) => {
      ev.stopPropagation();
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore if browser restricts fullscreen
      }
      this.focusInputSilently();
    });

    document.addEventListener('fullscreenchange', () => {
      const isFs = Boolean(document.fullscreenElement);
      this.btnFullscreen.classList.toggle('is-active', isFs);
      this.btnFullscreen.setAttribute('aria-pressed', String(isFs));
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MotsMagiquesApp();
});
