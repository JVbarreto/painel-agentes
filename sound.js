// Motor de áudio procedural (Web Audio API, zero dependências) para a sala de Coffee Break.
// Não inicia AudioContext no carregamento da página — apenas após interação do usuário.

(function () {
  "use strict";

  const ESTACOES = [
    { id: "off", nome: "Desligado", icone: "🔇", bpm: 0 },
    { id: "lofi", nome: "Lo-Fi Café", icone: "🎵", bpm: 76 },
    { id: "synthwave", nome: "Synthwave Dark", icone: "🌌", bpm: 100 },
    { id: "jazz", nome: "Jazz Suave", icone: "🎷", bpm: 88 }
  ];

  // Progressões musicais em MIDI (convertidas para Hz)
  const ACORDES_LOFI = [
    [53, 57, 60, 64, 67], // Fmaj9
    [52, 55, 59, 62, 67], // Em7
    [50, 53, 57, 60, 64], // Dm9
    [48, 52, 55, 59, 62]  // Cmaj9
  ];

  const ACORDES_SYNTH = [
    [45, 52, 57, 60], // Am
    [41, 48, 53, 57], // F
    [48, 55, 60, 64], // C
    [43, 50, 55, 59]  // G
  ];

  const ACORDES_JAZZ = [
    [50, 57, 60, 64, 65], // Dm9
    [43, 53, 59, 64],     // G13
    [48, 52, 59, 62, 67], // Cmaj9
    [45, 55, 60, 64]      // Am7
  ];

  function midiParaHz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  class SomCoffeeBreak {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.vinilNode = null;
      this.vinilGain = null;
      this.noiseBuffer = null;

      this.estacaoIdx = 0; // "off" até o usuário clicar
      this.mudo = false;
      this.timer = null;
      this.passo = 0;
      this.ultimoBeat = 0;
      this.volumeBase = 0.16;
    }

    _garantirCtx() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(function () {});
        }
        return true;
      }
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.mudo ? 0 : this.volumeBase;
        this.master.connect(this.ctx.destination);

        // Buffer de ruído curto (usado em chimbal suave e textura de vinil lo-fi)
        const len = Math.floor(this.ctx.sampleRate * 1.5);
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(function () {});
        }
        return true;
      } catch (_err) {
        return false;
      }
    }

    _iniciarVinil() {
      if (!this.ctx || !this.noiseBuffer || this.vinilNode) return;
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const filtro = this.ctx.createBiquadFilter();
        filtro.type = "bandpass";
        filtro.frequency.value = 1800;
        filtro.Q.value = 0.9;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.025;

        src.connect(filtro);
        filtro.connect(gain);
        gain.connect(this.master);
        src.start();
        this.vinilNode = src;
        this.vinilGain = gain;
      } catch (_e) {
        // Ignora se falhar
      }
    }

    _pararVinil() {
      if (this.vinilNode) {
        try {
          this.vinilNode.stop();
          this.vinilNode.disconnect();
        } catch (_e) {}
        this.vinilNode = null;
        this.vinilGain = null;
      }
    }

    _pararLoop() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this._pararVinil();
    }

    _tocarAcorde(notas, duracao, tipo, cutoff, ganho) {
      if (!this.ctx || !this.master) return;
      const t = this.ctx.currentTime;
      const filtro = this.ctx.createBiquadFilter();
      filtro.type = "lowpass";
      filtro.frequency.setValueAtTime(cutoff, t);
      filtro.frequency.exponentialRampToValueAtTime(Math.max(260, cutoff * 0.55), t + duracao);

      const gEnv = this.ctx.createGain();
      gEnv.gain.setValueAtTime(0.0001, t);
      gEnv.gain.linearRampToValueAtTime(ganho, t + 0.09);
      gEnv.gain.exponentialRampToValueAtTime(0.0001, t + duracao);

      filtro.connect(gEnv);
      gEnv.connect(this.master);

      notas.forEach((midi, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = tipo;
        osc.frequency.value = midiParaHz(midi);
        osc.detune.value = (idx - 2) * 3.5; // textura quente analógica
        osc.connect(filtro);
        osc.start(t);
        osc.stop(t + duracao + 0.08);
      });
    }

    _tocarBumbo(ganho) {
      if (!this.ctx || !this.master) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(118, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.16);
      g.gain.setValueAtTime(ganho, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.24);
    }

    _tocarChimbal(ganho, duracao) {
      if (!this.ctx || !this.master || !this.noiseBuffer) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 5200;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(ganho, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duracao);

      src.connect(hp);
      hp.connect(g);
      g.connect(this.master);
      src.start(t, Math.random() * 0.5, duracao + 0.02);
    }

    _tocarBaixo(midi, duracao, ganho) {
      if (!this.ctx || !this.master) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = midiParaHz(midi);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 340;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(ganho, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duracao);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + duracao + 0.05);
    }

    _executarPasso(estacao) {
      const sub = this.passo % 8; // colcheias por compasso
      const bar = Math.floor(this.passo / 8);
      const beatMs = (60 / estacao.bpm) * 500;
      const durAcorde = (beatMs * 8) / 1000;

      try {
        if (estacao.id === "lofi") {
          if (sub === 0) {
            const ac = ACORDES_LOFI[bar % ACORDES_LOFI.length];
            this._tocarAcorde(ac, durAcorde * 0.95, "triangle", 1150, 0.22);
            this._tocarBaixo(ac[0] - 12, durAcorde * 0.72, 0.26);
            this._tocarBumbo(0.45);
            this.ultimoBeat = performance.now();
          } else if (sub === 3) {
            this._tocarBumbo(0.28);
            this.ultimoBeat = performance.now();
          } else if (sub === 4) {
            this._tocarChimbal(0.11, 0.09);
            this.ultimoBeat = performance.now();
          } else if (sub === 2 || sub === 6) {
            this._tocarChimbal(0.045, 0.045);
          }
          // Nota solta melódica estilo Rhodes
          if (sub === 5 && Math.random() > 0.35) {
            const ac = ACORDES_LOFI[bar % ACORDES_LOFI.length];
            const nota = ac[Math.floor(Math.random() * ac.length)] + 12;
            this._tocarAcorde([nota], 0.65, "sine", 1600, 0.14);
          }
        } else if (estacao.id === "synthwave") {
          const ac = ACORDES_SYNTH[bar % ACORDES_SYNTH.length];
          if (sub === 0) {
            this._tocarAcorde(ac, durAcorde * 0.96, "sawtooth", 780, 0.14);
          }
          // Baixo analógico pulsante em colcheias
          this._tocarBaixo(ac[0] - 12, (beatMs / 1000) * 0.8, sub % 2 === 0 ? 0.26 : 0.16);
          if (sub === 0 || sub === 4) {
            this._tocarBumbo(0.42);
            this.ultimoBeat = performance.now();
          }
          if (sub === 2 || sub === 6) {
            this._tocarChimbal(0.08, 0.06);
          }
        } else if (estacao.id === "jazz") {
          const ac = ACORDES_JAZZ[bar % ACORDES_JAZZ.length];
          if (sub === 0 || sub === 5) {
            this._tocarAcorde(ac, sub === 0 ? durAcorde * 0.62 : durAcorde * 0.36, "sine", 1500, 0.22);
            this.ultimoBeat = performance.now();
          }
          if (sub === 0 || sub === 2 || sub === 4 || sub === 6) {
            this._tocarBaixo(ac[0] - 12 + (sub === 6 ? 2 : 0), 0.38, 0.22);
            this._tocarChimbal(sub === 4 ? 0.08 : 0.04, 0.055);
          }
        }
      } catch (_err) {
        // Ignora erro transitório de áudio
      }
      this.passo += 1;
    }

    definirEstacao(id) {
      const idx = ESTACOES.findIndex((e) => e.id === id);
      if (idx === -1) return this.getEstado();
      this.estacaoIdx = idx;
      this._pararLoop();
      this.passo = 0;

      const estacao = ESTACOES[this.estacaoIdx];
      if (estacao.id === "off") {
        return this.getEstado();
      }
      if (!this._garantirCtx()) {
        return this.getEstado();
      }
      if (this.mudo) {
        this.mudo = false;
        this.master.gain.value = this.volumeBase;
      }
      if (estacao.id === "lofi") {
        this._iniciarVinil();
      }
      const intervaloMs = Math.round((60 / estacao.bpm) * 500);
      this._executarPasso(estacao);
      this.timer = setInterval(() => {
        this._executarPasso(estacao);
      }, intervaloMs);
      return this.getEstado();
    }

    ciclarEstacao() {
      const prox = (this.estacaoIdx + 1) % ESTACOES.length;
      return this.definirEstacao(ESTACOES[prox].id);
    }

    alternarMudo() {
      this.mudo = !this.mudo;
      if (this.ctx && this.master) {
        this.master.gain.setTargetAtTime(this.mudo ? 0 : this.volumeBase, this.ctx.currentTime, 0.04);
      }
      return this.getEstado();
    }

    getEstado() {
      const est = ESTACOES[this.estacaoIdx];
      return {
        estacao: est.id,
        nome: est.nome,
        icone: est.icone,
        tocando: est.id !== "off",
        mudo: this.mudo
      };
    }

    getNivelBatida() {
      const est = ESTACOES[this.estacaoIdx];
      if (est.id === "off" || this.mudo || !this.ultimoBeat) return 0;
      const dt = (performance.now() - this.ultimoBeat) / 1000;
      if (dt < 0 || dt > 0.6) return 0;
      return Math.max(0, 1 - dt / 0.42);
    }

    // Efeitos sonoros suaves para cliques nos objetos do Térreo
    tocarClickTV() {
      if (this.mudo || !this._garantirCtx()) return;
      try {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.06);
        g.gain.setValueAtTime(0.28, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        osc.connect(g);
        g.connect(this.master);
        osc.start(t);
        osc.stop(t + 0.09);
      } catch (_e) {}
    }

    tocarCafe() {
      if (this.mudo || !this._garantirCtx()) return;
      try {
        const t = this.ctx.currentTime;
        [66, 71, 78].forEach((midi, i) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = midiParaHz(midi);
          const s = t + i * 0.07;
          g.gain.setValueAtTime(0.0001, s);
          g.gain.linearRampToValueAtTime(0.26, s + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, s + 0.35);
          osc.connect(g);
          g.connect(this.master);
          osc.start(s);
          osc.stop(s + 0.38);
        });
      } catch (_e) {}
    }

    tocarArcade() {
      if (this.mudo || !this._garantirCtx()) return;
      try {
        const t = this.ctx.currentTime;
        [72, 76, 79, 84].forEach((midi, i) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = "square";
          osc.frequency.value = midiParaHz(midi);
          const s = t + i * 0.05;
          g.gain.setValueAtTime(0.08, s);
          g.gain.exponentialRampToValueAtTime(0.0001, s + 0.09);
          osc.connect(g);
          g.connect(this.master);
          osc.start(s);
          osc.stop(s + 0.1);
        });
      } catch (_e) {}
    }

    tocarMiau() {
      if (this.mudo || !this._garantirCtx()) return;
      try {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(790, t + 0.08);
        osc.frequency.exponentialRampToValueAtTime(465, t + 0.25);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.22, t + 0.035);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.27);
        osc.connect(g);
        g.connect(this.master);
        osc.start(t);
        osc.stop(t + 0.29);
      } catch (_e) {}
    }
  }

  window.SomCoffeeBreak = SomCoffeeBreak;
})();
