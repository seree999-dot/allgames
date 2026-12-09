/* ==========================================================================
   English Island Adventure - Audio & English Speech Synthesis Engine
   Handles safe Web Speech TTS (Normal & Slow Turtle Mode) + Web Audio SFX
   ========================================================================== */

(function (global) {
  'use strict';

  const SOUND_PREF_KEY = 'english_island_sound_v1';

  class AudioEngineClass {
    constructor() {
      this.ctx = null;
      this.soundEnabled = true;
      this.defaultTierRate = 0.92;
      this.activeBtnTimer = null;
      this.activeBtn = null;
      this.cachedVoice = null;

      try {
        const saved = global.localStorage.getItem(SOUND_PREF_KEY);
        if (saved === 'off') {
          this.soundEnabled = false;
        }
      } catch (_err) {
        this.soundEnabled = true;
      }

      if (this.hasSpeech()) {
        try {
          this._pickVoice();
          if (typeof global.speechSynthesis.addEventListener === 'function') {
            global.speechSynthesis.addEventListener('voiceschanged', () => this._pickVoice());
          }
        } catch (_err) {
          // Ignore voice list errors in restricted sandboxes
        }
      }
    }

    hasSpeech() {
      return typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined';
    }

    isEnabled() {
      return this.soundEnabled;
    }

    setTierRate(rate) {
      if (typeof rate === 'number' && rate > 0.4 && rate < 1.5) {
        this.defaultTierRate = rate;
      }
    }

    toggleSound() {
      this.soundEnabled = !this.soundEnabled;
      try {
        global.localStorage.setItem(SOUND_PREF_KEY, this.soundEnabled ? 'on' : 'off');
      } catch (_err) {
        // Ignore storage error
      }
      if (!this.soundEnabled) {
        this.stopSpeech();
      } else {
        this.playClick();
      }
      return this.soundEnabled;
    }

    _ensureCtx() {
      if (!this.soundEnabled) return null;
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        try {
          this.ctx = new AudioCtx();
        } catch (_err) {
          return null;
        }
      }
      if (this.ctx.state === 'suspended') {
        try {
          this.ctx.resume();
        } catch (_err) {
          // Ignore resume failure
        }
      }
      return this.ctx;
    }

    _pickVoice() {
      if (!this.hasSpeech()) return null;
      try {
        const voices = global.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;
        this.cachedVoice =
          voices.find((v) => v.lang === 'en-US' && /google|natural|samantha|aria/i.test(v.name)) ||
          voices.find((v) => v.lang === 'en-US') ||
          voices.find((v) => v.lang === 'en-GB') ||
          voices.find((v) => /^en/i.test(v.lang)) ||
          null;
      } catch (_err) {
        this.cachedVoice = null;
      }
      return this.cachedVoice;
    }

    stopSpeech() {
      if (this.activeBtnTimer) {
        clearTimeout(this.activeBtnTimer);
        this.activeBtnTimer = null;
      }
      if (this.activeBtn) {
        this.activeBtn.classList.remove('is-speaking');
        this.activeBtn = null;
      }
      if (this.hasSpeech()) {
        try {
          global.speechSynthesis.cancel();
        } catch (_err) {
          // Ignore cancel error
        }
      }
    }

    _pulseButton(buttonEl, durationMs) {
      if (!buttonEl) return;
      if (this.activeBtn && this.activeBtn !== buttonEl) {
        this.activeBtn.classList.remove('is-speaking');
      }
      if (this.activeBtnTimer) {
        clearTimeout(this.activeBtnTimer);
      }
      this.activeBtn = buttonEl;
      buttonEl.classList.add('is-speaking');
      this.activeBtnTimer = setTimeout(() => {
        if (this.activeBtn) {
          this.activeBtn.classList.remove('is-speaking');
          this.activeBtn = null;
        }
        this.activeBtnTimer = null;
      }, durationMs);
    }

    speak(text, options) {
      if (!text) return;
      const opts = options || {};
      const rate = typeof opts.rate === 'number' ? opts.rate : this.defaultTierRate;
      const buttonEl = opts.buttonEl || null;

      this.stopSpeech();
      this._pulseButton(buttonEl, Math.min(3400, Math.max(700, text.length * 95)));

      if (!this.soundEnabled || !this.hasSpeech()) {
        return;
      }

      try {
        const utter = new global.SpeechSynthesisUtterance(String(text));
        utter.lang = 'en-US';
        utter.rate = rate;
        utter.pitch = 1.04;
        const voice = this.cachedVoice || this._pickVoice();
        if (voice) {
          utter.voice = voice;
        }
        utter.onend = () => {
          if (this.activeBtn === buttonEl && buttonEl) {
            buttonEl.classList.remove('is-speaking');
            this.activeBtn = null;
          }
        };
        utter.onerror = () => {
          if (this.activeBtn === buttonEl && buttonEl) {
            buttonEl.classList.remove('is-speaking');
            this.activeBtn = null;
          }
        };
        global.speechSynthesis.speak(utter);
      } catch (_err) {
        // Silent fallback when speechSynthesis is blocked
      }
    }

    speakSlow(text, buttonEl) {
      this.speak(text, { rate: 0.65, buttonEl });
    }

    _tone(freq, startOffset, duration, type, gainPeak) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + (startOffset || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(gainPeak || 0.14, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_err) {
        // Ignore Web Audio errors
      }
    }

    playClick() {
      this._tone(540, 0, 0.065, 'triangle', 0.09);
    }

    playFlip() {
      this._tone(420, 0, 0.05, 'sine', 0.08);
      this._tone(630, 0.04, 0.07, 'sine', 0.08);
    }

    playCorrect() {
      // Rising C-E-G major triad
      this._tone(523.25, 0, 0.12, 'triangle', 0.13);
      this._tone(659.25, 0.09, 0.14, 'triangle', 0.13);
      this._tone(783.99, 0.18, 0.24, 'triangle', 0.15);
    }

    playWrong() {
      // Gentle soft marimba thud (never harsh)
      this._tone(240, 0, 0.14, 'sine', 0.12);
      this._tone(190, 0.11, 0.18, 'sine', 0.11);
    }

    playVictory() {
      // Cheerful 4-note fanfare arpeggio
      this._tone(523.25, 0, 0.14, 'triangle', 0.14);
      this._tone(659.25, 0.12, 0.14, 'triangle', 0.14);
      this._tone(783.99, 0.24, 0.15, 'triangle', 0.14);
      this._tone(1046.5, 0.36, 0.38, 'triangle', 0.16);
    }
  }

  global.AudioEngine = new AudioEngineClass();
})(window);
