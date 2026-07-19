/**
 * AUDIO MANAGER & SOUND EFFECTS SYNTHESIZER
 * Built with Web Audio API for zero external file dependencies!
 */

class AudioManager {
    constructor() {
        this.audioCtx = null;
        this.bgmAudio = null;
        this.isMuted = false;
        this.bgmPlaying = false;
    }

    init() {
        if (!this.audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioCtx = new AudioContext();
        }
        
        if (!this.bgmAudio && CONFIG.bgmUrl) {
            this.bgmAudio = new Audio(CONFIG.bgmUrl);
            this.bgmAudio.loop = true;
            this.bgmAudio.volume = CONFIG.bgmVolume || 0.3;
        }
    }

    toggleBGM() {
        this.init();
        if (!this.bgmAudio) return false;

        if (this.bgmPlaying) {
            this.bgmAudio.pause();
            this.bgmPlaying = false;
        } else {
            this.bgmAudio.play().then(() => {
                this.bgmPlaying = true;
            }).catch(e => {
                console.log("BGM autoplay prevented:", e);
            });
        }
        return this.bgmPlaying;
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.bgmAudio) {
            this.bgmAudio.muted = this.isMuted;
        }
        return this.isMuted;
    }

    // Sound Synthesizers using Web Audio API
    playChime() {
        if (this.isMuted) return;
        this.init();
        if (!this.audioCtx) return;

        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.3); // C6

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now);
        osc.stop(now + 0.5);
    }

    playEnvelopeOpen() {
        if (this.isMuted) return;
        this.init();
        if (!this.audioCtx) return;

        const now = this.audioCtx.currentTime;
        // Two soft pleasant notes
        [440, 659.25].forEach((freq, i) => {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.08);
            gain.gain.setValueAtTime(0.15, now + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.start(now + i * 0.08);
            osc.stop(now + i * 0.08 + 0.3);
        });
    }

    playPop() {
        if (this.isMuted) return;
        this.init();
        if (!this.audioCtx) return;

        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now);
        osc.stop(now + 0.08);
    }

    playFanfare() {
        if (this.isMuted) return;
        this.init();
        if (!this.audioCtx) return;

        const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
        const now = this.audioCtx.currentTime;

        notes.forEach((freq, index) => {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + index * 0.12);

            gain.gain.setValueAtTime(0.25, now + index * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.12 + 0.4);

            osc.connect(gain);
            gain.connect(this.audioCtx.destination);

            osc.start(now + index * 0.12);
            osc.stop(now + index * 0.12 + 0.4);
        });
    }
}

const audioManager = new AudioManager();
