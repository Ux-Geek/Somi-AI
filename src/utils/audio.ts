// High-fidelity web synthesis audios for gamification (Duolingo/Headway feel)
class GameSoundEngine {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Beautiful high arpeggio for victory/correct option
  playSuccess() {
    try {
      const ctx = this.initCtx();
      const now = ctx.currentTime;
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.15, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(start);
        osc.stop(start + duration);
      };

      playTone(523.25, now, 0.35); // C5
      playTone(659.25, now + 0.08, 0.35); // E5
      playTone(783.99, now + 0.16, 0.45); // G5
      playTone(1046.50, now + 0.24, 0.6); // C6
    } catch (e) {
      // AudioContext barred in some sandbox modes
    }
  }

  // Double low buzz for incorrect option
  playError() {
    try {
      const ctx = this.initCtx();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      // Low friction frequency
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.25);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(now + 0.3);
    } catch (e) {
      // Safe fallback
    }
  }

  // Upward chime for level-up or streak claim
  playStreakLevelUp() {
    try {
      const ctx = this.initCtx();
      const now = ctx.currentTime;

      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.2, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      playTone(440, now, 0.2); // A4
      playTone(554, now + 0.1, 0.2); // C#5
      playTone(659, now + 0.2, 0.2); // E5
      playTone(880, now + 0.3, 0.5); // A5
    } catch (e) {}
  }
}

export const sounds = new GameSoundEngine();
