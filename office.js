// Prédio animado de 3 andares — estética Estúdio Criativo Aconchegante (madeira nogueira, plantas pendentes,
// janelas para floresta de pinheiros, prateleiras com pisca-pisca quente e iluminação âmbar).
// Visões: "predio", "frutas" (2º andar), "viewz" (1º andar) e "terreo" (Coffee Break compartilhado).

(function () {
  "use strict";

  const WORLD_W = 1200;
  const WORLD_H_PREDIO = 860;
  const WORLD_H_ANDAR = 660;
  const CORREDOR_Y = 406;

  // Áreas clicáveis da fachada (visão "predio")
  const CAIXA_ANDAR_FRUTAS = { x: 118, y: 46, w: 1048, h: 188 };
  const CAIXA_ANDAR_VIEWZ = { x: 118, y: 246, w: 1048, h: 188 };
  const CAIXA_ANDAR_CLIPFY = { x: 118, y: 446, w: 1048, h: 188 };
  const CAIXA_ANDAR_TERREO = { x: 118, y: 646, w: 1048, h: 188 };
  const CAIXA_ELEVADOR_PORTA = { x: 28, y: 20, w: 62, h: 56 };

  // Portal para o Térreo dentro dos andares 3º / 2º / 1º
  const CAIXA_PORTAL_TERREO = { x: 24, y: 442, w: 552, h: 196 };

  // Objetos interativos clicáveis no Térreo ("visao === terreo")
  const PROP_TV = { x: 86, y: 98, w: 312, h: 114 };
  const PROP_SOM = { x: 448, y: 98, w: 304, h: 114 };
  const PROP_CAFE = { x: 810, y: 98, w: 334, h: 114 };
  const PROP_ARCADE = { x: 890, y: 416, w: 250, h: 98 };
  const PROP_TV_FRUTAS = { x: 528, y: 100, w: 152, h: 86 };
  const PROP_TV_VIEWZ = { x: 726, y: 100, w: 152, h: 86 };
  const PROP_TV_CLIPFY = { x: 726, y: 100, w: 152, h: 86 };

  const CANAIS_TV = [
    { id: "off", nome: "Desligada", icone: "⬛" },
    { id: "lofi", nome: "Lo-Fi Chill", icone: "🌙" },
    { id: "banana", nome: "Caio Banana", icone: "🍌" },
    { id: "viewz", nome: "Cortes Viewz", icone: "🎬" },
    { id: "placar", nome: "Placar ao Vivo", icone: "📊" }
  ];

  // Paleta inspirada na referência: verde-sálvia, âmbar quente, terracota, creme e nogueira
  const ESTADO_META = {
    parado: { rotulo: "Parado", icone: "☕", cor: "#c4b099", brilho: "rgba(196,176,153,0.35)" },
    trabalhando: { rotulo: "Trabalhando", icone: "⚡", cor: "#66d98c", brilho: "rgba(102,217,140,0.5)" },
    esperando_aprovacao: { rotulo: "Aprovação", icone: "⏳", cor: "#ffca57", brilho: "rgba(255,202,87,0.55)" },
    concluido: { rotulo: "Concluído", icone: "✓", cor: "#7abaff", brilho: "rgba(122,186,255,0.45)" },
    bloqueado: { rotulo: "Bloqueado", icone: "🚨", cor: "#ff7266", brilho: "rgba(255,114,102,0.6)" }
  };

  // Paleta terrosa/orgânica harmonizada para os bonecos (combinando com madeira, sálvia e luz quente)
  const PERFIS_CONHECIDOS = {
    "estudo-roteiro": {
      nomeCurto: "Roteiro", cor: "#f4be55", corEscura: "#a87720", cabelo: "#3b2316", pele: "#f2c6a0", acessorio: "boina",
      mesaPredio: { x: 235, y: 174 },
      mesaAndar: { x: 175, y: 250 }
    },
    "geracao-flow": {
      nomeCurto: "Flow", cor: "#e5894f", corEscura: "#9e4d20", cabelo: "#1f1916", pele: "#dda57a", acessorio: "fone",
      mesaPredio: { x: 470, y: 202 },
      mesaAndar: { x: 460, y: 250 }
    },
    "edicao": {
      nomeCurto: "Edição", cor: "#d97b96", corEscura: "#91415a", cabelo: "#2c1d24", pele: "#f2c6a0", acessorio: "bone",
      mesaPredio: { x: 705, y: 174 },
      mesaAndar: { x: 745, y: 250 }
    },
    "analise-final": {
      nomeCurto: "Análise", cor: "#d96e5d", corEscura: "#8f3c2f", cabelo: "#382419", pele: "#c88d63", acessorio: "oculos",
      mesaPredio: { x: 940, y: 202 },
      mesaAndar: { x: 1025, y: 250 }
    },
    "mineracao": {
      nomeCurto: "Mineração", cor: "#5db88a", corEscura: "#2e7854", cabelo: "#1b241f", pele: "#e3b393", acessorio: "viseira",
      mesaPredio: { x: 210, y: 374 },
      mesaAndar: { x: 200, y: 196 }
    },
    "edicao-cortes": {
      nomeCurto: "Cortes", cor: "#76cf7e", corEscura: "#3d8544", cabelo: "#2b1d14", pele: "#f2c6a0", acessorio: "fone",
      mesaPredio: { x: 412, y: 402 },
      mesaAndar: { x: 600, y: 196 }
    },
    "postagem": {
      nomeCurto: "Postagem", cor: "#6ea8d9", corEscura: "#376891", cabelo: "#211d1a", pele: "#d6996f", acessorio: "bone",
      mesaPredio: { x: 614, y: 374 },
      mesaAndar: { x: 1000, y: 196 }
    },
    "registro": {
      nomeCurto: "Registro", cor: "#a992d6", corEscura: "#634c91", cabelo: "#291e16", pele: "#edc09c", acessorio: "oculos",
      mesaPredio: { x: 816, y: 402 },
      mesaAndar: { x: 385, y: 324 }
    },
    "placar": {
      nomeCurto: "Placar", cor: "#63b5b5", corEscura: "#317373", cabelo: "#2f221a", pele: "#c88f68", acessorio: "gravata",
      mesaPredio: { x: 1020, y: 374 },
      mesaAndar: { x: 815, y: 324 }
    },
    "clipfy-mineracao": {
      nomeCurto: "Mineração", cor: "#5ec4ff", corEscura: "#256d9c", cabelo: "#1f242c", pele: "#f2c6a0", acessorio: "viseira",
      mesaPredio: { x: 210, y: 574 },
      mesaAndar: { x: 200, y: 196 }
    },
    "clipfy-edicao-cortes": {
      nomeCurto: "Cortes", cor: "#7ea6ff", corEscura: "#3a569e", cabelo: "#2b211b", pele: "#dda57a", acessorio: "fone",
      mesaPredio: { x: 412, y: 602 },
      mesaAndar: { x: 600, y: 196 }
    },
    "clipfy-postagem": {
      nomeCurto: "Postagem", cor: "#54d6d6", corEscura: "#25757a", cabelo: "#1d1d24", pele: "#edc09c", acessorio: "bone",
      mesaPredio: { x: 614, y: 574 },
      mesaAndar: { x: 1000, y: 196 }
    },
    "clipfy-registro-links": {
      nomeCurto: "Registro", cor: "#a792ff", corEscura: "#5c48a3", cabelo: "#2c1e16", pele: "#c88d63", acessorio: "oculos",
      mesaPredio: { x: 816, y: 602 },
      mesaAndar: { x: 385, y: 324 }
    },
    "clipfy-placar": {
      nomeCurto: "Placar", cor: "#f4be55", corEscura: "#9e701e", cabelo: "#241d17", pele: "#e3b393", acessorio: "gravata",
      mesaPredio: { x: 1020, y: 574 },
      mesaAndar: { x: 815, y: 324 }
    }
  };

  // Slots do Térreo na fachada (máximo 4 em pausa simultânea no prédio)
  const SLOTS_TERREO_PREDIO = [
    { x: 235, y: 774 },
    { x: 470, y: 802 },
    { x: 705, y: 774 },
    { x: 940, y: 802 }
  ];

  // 14 assentos espaçosos (sofás, poltronas e cadeiras de mesa) no Térreo completo
  const SLOTS_TERREO_ANDAR = [
    { x: 146, y: 326, assento: "sofa", cor: "#3b4d3f" },
    { x: 344, y: 356, assento: "poltrona", cor: "#9e533c" },
    { x: 538, y: 326, assento: "poltrona", cor: "#4b6352" },
    { x: 738, y: 356, assento: "cadeira", cor: "#6e4628" },
    { x: 990, y: 326, assento: "cadeira", cor: "#6e4628" },
    { x: 215, y: 562, assento: "sofa", cor: "#6b5039" },
    { x: 485, y: 594, assento: "cadeira", cor: "#6e4628" },
    { x: 755, y: 562, assento: "poltrona", cor: "#a8772e" },
    { x: 1018, y: 604, assento: "banqueta", cor: "#5c3b24" },
    { x: 260, y: 462, assento: "poltrona", cor: "#3e586e" },
    { x: 452, y: 478, assento: "cadeira", cor: "#6e4628" },
    { x: 644, y: 462, assento: "poltrona", cor: "#7a4c3b" },
    { x: 836, y: 478, assento: "cadeira", cor: "#6e4628" },
    { x: 1122, y: 558, assento: "banqueta", cor: "#5c3b24" }
  ];

  const PONTOS_APROVACAO_ANDAR = [
    { x: 695, y: 594 },
    { x: 845, y: 594 },
    { x: 925, y: 560 }
  ];

  const PONTOS_BLOQUEADO_ANDAR = [
    { x: 1025, y: 594 },
    { x: 1115, y: 562 },
    { x: 1070, y: 612 }
  ];

  const MESAS_EXTRA_FRUTAS_PREDIO = [{ x: 352, y: 156 }, { x: 588, y: 156 }, { x: 822, y: 156 }];
  const MESAS_EXTRA_FRUTAS_ANDAR = [{ x: 318, y: 170 }, { x: 885, y: 170 }];
  const MESAS_EXTRA_VIEWZ_PREDIO = [{ x: 310, y: 354 }, { x: 512, y: 354 }, { x: 714, y: 354 }];
  const MESAS_EXTRA_VIEWZ_ANDAR = [{ x: 400, y: 196 }, { x: 800, y: 196 }, { x: 190, y: 324 }];
  const MESAS_EXTRA_CLIPFY_PREDIO = [{ x: 310, y: 554 }, { x: 512, y: 554 }, { x: 714, y: 554 }];
  const MESAS_EXTRA_CLIPFY_ANDAR = [{ x: 400, y: 196 }, { x: 800, y: 196 }, { x: 190, y: 324 }];

  const CORES_FALLBACK = ["#f4be55", "#76cf7e", "#6ea8d9", "#e5894f", "#d97b96", "#63b5b5", "#a992d6"];
  const PELE_FALLBACK = ["#f2c6a0", "#dda57a", "#c88d63", "#d6996f"];
  const ACESSORIOS_FALLBACK = ["fone", "oculos", "bone", "boina"];

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function dentroCaixa(mx, my, c) {
    return mx >= c.x && mx <= c.x + c.w && my >= c.y && my <= c.y + c.h;
  }

  function arredondarRet(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function nomeCurtoDe(agente) {
    const conhecido = PERFIS_CONHECIDOS[agente.id];
    if (conhecido) return conhecido.nomeCurto;
    const base = (agente.funcao || agente.id || "Agente").trim().split(/\s+/)[0];
    return base.slice(0, 12);
  }

  function textoBolhaDe(agente) {
    const tarefa = (agente.tarefaAtual || "").trim();
    const resultado = (agente.ultimoResultado || "").trim();
    if (agente.estado === "concluido") {
      if (tarefa && !/^nenhuma tarefa/i.test(tarefa)) return tarefa;
      return resultado || "Tarefa concluída!";
    }
    return tarefa || resultado || "Pronto para agir";
  }

  function timeDe(agente) {
    if (agente.time === "viewz") return "viewz";
    if (agente.time === "clipfy") return "clipfy";
    return "frutas";
  }

  function podeIrParaCoffeeBreak(agente) {
    return agente.estado === "parado" || agente.estado === "concluido";
  }

  function zonaAndarDe(y) {
    if (y < 378) return "producao";
    if (y > 434) return "baixo";
    return "corredor";
  }

  function calcularRotaAndar(ax, ay, bx, by) {
    const dist = Math.hypot(bx - ax, by - ay);
    if (dist < 18) return [{ x: bx, y: by }];
    if (zonaAndarDe(ay) === zonaAndarDe(by)) return [{ x: bx, y: by }];

    const pts = [];
    const safeAX = Math.max(90, Math.min(1110, ax));
    const safeBX = Math.max(90, Math.min(1110, bx));
    pts.push({ x: safeAX, y: CORREDOR_Y });
    if (Math.abs(safeBX - safeAX) > 12) pts.push({ x: safeBX, y: CORREDOR_Y });
    pts.push({ x: bx, y: by });
    return pts;
  }

  function criarParticulaConfete(x, y) {
    const cores = ["#ffca57", "#66d98c", "#7abaff", "#e5894f", "#d97b96", "#f7ecd9"];
    const ang = -Math.PI * (0.15 + Math.random() * 0.7);
    const vel = 75 + Math.random() * 110;
    return {
      tipo: "confete",
      x: x + (Math.random() - 0.5) * 18,
      y: y - 24,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel - 20,
      cor: cores[Math.floor(Math.random() * cores.length)],
      tam: 3.5 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 10,
      vida: 1.4 + Math.random() * 0.5,
      maxVida: 1.9
    };
  }

  class EscritorioAnimado {
    constructor(canvas, camadaBolhas, opcoes) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.camadaBolhas = camadaBolhas;
      this.palco = canvas.parentElement;
      this.onSelectAgent = (opcoes && opcoes.onSelectAgent) || function () {};
      this.onSelectFloor = (opcoes && opcoes.onSelectFloor) || function () {};
      this.onInteracaoTerreo = (opcoes && opcoes.onInteracaoTerreo) || function () {};
      this.som = (opcoes && opcoes.somEngine) || null;

      this.visao = "predio"; // "predio" | "frutas" | "viewz" | "clipfy" | "terreo"
      this.hoverAndar = null;
      this.hoverProp = null;
      this.hoverGato = null;
      this.elevadorY = 112;

      // 1 gatinho carismático passeando em cada andar do prédio
      this.gatos = [
        {
          id: "haru", andar: "frutas", nome: "Haru", estilo: "listrado",
          corpo: "#e89242", detalhe: "#b35e1b", barriga: "#f7e8d2", olhos: "#5db86e", coleira: "#ffca57",
          x: 350, y: 214, alvoX: 600, alvoY: 216, dir: 1, pose: "andando",
          timerEstado: 4, fasePasso: 0, fasePiscar: 2.2, piscando: false, pulo: 0, velPulo: 0, timerZ: 0.7, carinhoTimer: 0
        },
        {
          id: "fumaca", andar: "viewz", nome: "Fumaça", estilo: "frajola",
          corpo: "#2f333b", detalhe: "#1d2026", barriga: "#f5efe6", olhos: "#f4be55", coleira: "#76cf7e",
          x: 520, y: 414, alvoX: 840, alvoY: 414, dir: 1, pose: "andando",
          timerEstado: 5, fasePasso: 1.4, fasePiscar: 3.1, piscando: false, pulo: 0, velPulo: 0, timerZ: 0.9, carinhoTimer: 0
        },
        {
          id: "mochi", andar: "clipfy", nome: "Mochi", estilo: "frajola",
          corpo: "#d8dee9", detalhe: "#5a6b82", barriga: "#f7f3eb", olhos: "#6dc4ff", coleira: "#6dc4ff",
          x: 420, y: 614, alvoX: 760, alvoY: 614, dir: 1, pose: "andando",
          timerEstado: 4.8, fasePasso: 2.1, fasePiscar: 2.5, piscando: false, pulo: 0, velPulo: 0, timerZ: 0.85, carinhoTimer: 0
        },
        {
          id: "cappuccino", andar: "terreo", nome: "Cappuccino", estilo: "siames",
          corpo: "#efe0c6", detalhe: "#6b4426", barriga: "#faf2e4", olhos: "#7abaff", coleira: "#d97c4a",
          x: 600, y: 814, alvoX: 360, alvoY: 814, dir: -1, pose: "andando",
          timerEstado: 4.5, fasePasso: 2.7, fasePiscar: 1.7, piscando: false, pulo: 0, velPulo: 0, timerZ: 0.8, carinhoTimer: 0
        }
      ];

      this.tvCanalIdx = 1; // Começa no canal Lo-Fi Chill
      this.tvCanalAndar = { frutas: 1, viewz: 1, clipfy: 1 }; // TVs animadas de cada andar começam em Lo-Fi Chill
      this.cafePreparando = 0;
      this.arcadeLigado = true;
      this.timerNota = 0;

      // Clima / evento sazonal do Brasil (atualizado pelo seasons.js via setEvento)
      this.evento = { id: "padrao", nome: "Dia comum", icone: "🌿", coresLuz: [], corBandeiras: [], particula: null };
      this.estacao = { id: "verao", nome: "Verão", icone: "☀️", arvores: ["#265436", "#377548", "#4d9158"], destaque: "#ffd86b", climaJanela: "vagalumes" };
      this.periodoDia = { id: "noite", nome: "Noite", icone: "🌙", ceu: ["#0b1224", "#172645", "#243854"], exterior: ["#0e1421", "#17202e", "#16110e"], feixe: "rgba(155, 195, 255, 0.11)", ambiente: "rgba(14, 20, 38, 0.08)", estrelas: 1.0, sol: { visivel: false }, lua: true };
      this.particulasClima = [];
      this._inicializarClima();

      this.personagens = new Map();
      this.ordemIds = [];
      this.bolhas = new Map();
      this.bolhaMedidas = new Map();
      this.particulas = [];
      this.vapores = [];

      this.selecionadoId = null;
      this.hoverId = null;
      this.filtroVisiveis = null;
      this.bolhasCompactas = true;

      this.larguraCss = WORLD_W;
      this.alturaCss = WORLD_H_PREDIO;
      this.scaleX = 1;
      this.scaleY = 1;
      this.dpr = 1;

      this.tempo = 0;
      this.ultimoFrame = performance.now();
      this.rafId = null;
      this.destruido = false;
      this.extrasUsados = { frutas: 0, viewz: 0, clipfy: 0 };

      for (let i = 0; i < 8; i++) {
        this.vapores.push(this._novoVapor(i * 0.35));
      }

      this.camadaBolhas.classList.add("visao-predio");
      this.palco.classList.add("modo-predio");

      this._resizeObserver = new ResizeObserver(() => this._ajustarTamanho());
      this._resizeObserver.observe(this.palco);
      this._ajustarTamanho();

      this._onPointerMove = (e) => this._tratarHover(e);
      this._onPointerLeave = () => {
        this.hoverId = null;
        this.hoverGato = null;
        this.hoverAndar = null;
        this.hoverProp = null;
        this.canvas.style.cursor = "default";
      };
      this._onClick = (e) => this._tratarClique(e);

      this.canvas.addEventListener("pointermove", this._onPointerMove);
      this.canvas.addEventListener("pointerleave", this._onPointerLeave);
      this.canvas.addEventListener("click", this._onClick);

      this._iniciarLoop();
    }

    _novoVapor(atraso) {
      return {
        x: 966 + (Math.random() - 0.5) * 28,
        y: 162,
        vy: 16 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 12,
        fase: Math.random() * Math.PI * 2,
        vida: atraso || 0,
        maxVida: 2.1 + Math.random() * 0.6
      };
    }

    _somEstado() {
      return this.som ? this.som.getEstado() : { estacao: "off", nome: "Desligado", icone: "🔇", tocando: false, mudo: false };
    }

    _notificarInteracao(tipo, mensagem) {
      this.onInteracaoTerreo({
        tipo: tipo,
        mensagem: mensagem,
        estado: this.getEstadoInterativo()
      });
    }

    getEstadoInterativo() {
      return {
        tv: CANAIS_TV[this.tvCanalIdx],
        som: this._somEstado(),
        cafePreparando: this.cafePreparando > 0,
        arcadeLigado: this.arcadeLigado
      };
    }

    ciclarTV() {
      this.tvCanalIdx = (this.tvCanalIdx + 1) % CANAIS_TV.length;
      const canal = CANAIS_TV[this.tvCanalIdx];
      if (this.som) this.som.tocarClickTV();
      this._emitirEmoji(242, 160, "📺");
      this._notificarInteracao("tv", "TV mudada para: " + canal.icone + " " + canal.nome);
      return canal;
    }

    ciclarTVAndar(andar) {
      if (andar !== "frutas" && andar !== "viewz" && andar !== "clipfy") return this.ciclarTV();
      this.tvCanalAndar[andar] = (this.tvCanalAndar[andar] + 1) % CANAIS_TV.length;
      const canal = CANAIS_TV[this.tvCanalAndar[andar]];
      const box = andar === "frutas" ? PROP_TV_FRUTAS : andar === "viewz" ? PROP_TV_VIEWZ : PROP_TV_CLIPFY;
      if (this.som) this.som.tocarClickTV();
      this._emitirEmoji(box.x + box.w / 2, box.y + 38, "📺");
      const rotulo = andar === "frutas" ? "3º Andar (Frutas)" : andar === "viewz" ? "2º Andar (Viewz)" : "1º Andar (Clipfy)";
      this._notificarInteracao("tv", "TV do " + rotulo + ": " + canal.icone + " " + canal.nome);
      return canal;
    }

    ciclarSom() {
      if (!this.som) return this._somEstado();
      const est = this.som.ciclarEstacao();
      this._emitirEmoji(600, 148, est.tocando ? "🎵" : "🔇");
      this._notificarInteracao(
        "som",
        est.tocando ? ("Tocando agora no Térreo: " + est.icone + " " + est.nome) : "Som do Térreo desligado"
      );
      return est;
    }

    alternarMudoSom() {
      if (!this.som) return this._somEstado();
      const est = this.som.alternarMudo();
      this._notificarInteracao("som", est.mudo ? "Som silenciado" : "Volume reativado");
      return est;
    }

    passarCafe() {
      this.cafePreparando = 5.5;
      if (this.som) this.som.tocarCafe();
      for (let i = 0; i < 6; i++) {
        this._emitirEmoji(970 + (Math.random() - 0.5) * 60, 152, "☕");
      }
      if (this.visao === "terreo") {
        const livres = Array.from(this.personagens.values()).filter((p) => this._estaNaVisao(p.agente));
        if (livres.length > 0) {
          const escolhido = livres[Math.floor(Math.random() * livres.length)];
          escolhido.velocidade = 98;
          this._definirDestino(escolhido, 975 + (Math.random() - 0.5) * 40, 290);
          escolhido.timerComportamento = 7;
        }
      }
      this._notificarInteracao("cafe", "Café fresco passando no Térreo!");
    }

    alternarArcade() {
      this.arcadeLigado = !this.arcadeLigado;
      if (this.som) this.som.tocarArcade();
      this._emitirEmoji(1015, 440, "🕹️");
      this._notificarInteracao("arcade", this.arcadeLigado ? "Arcade do Térreo ligado" : "Arcade em pausa");
      return this.arcadeLigado;
    }

    _emitirEmoji(x, y, emoji) {
      this.particulas.push({
        tipo: "emoji",
        texto: emoji,
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 28,
        vy: -32 - Math.random() * 20,
        tam: 16,
        vida: 1.3,
        maxVida: 1.3
      });
    }

    _worldH() {
      return this.visao === "predio" ? WORLD_H_PREDIO : WORLD_H_ANDAR;
    }

    _ajustarTamanho() {
      const rect = this.palco.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const wh = this._worldH();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.larguraCss = rect.width;
      this.alturaCss = rect.height;
      this.scaleX = rect.width / WORLD_W;
      this.scaleY = rect.height / wh;

      const targetW = Math.round(rect.width * this.dpr);
      const targetH = Math.round(rect.height * this.dpr);
      if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
      }
      this._medirBolhas();
      this._atualizarPosicaoBolhas();
    }

    _medirBolhas() {
      this.bolhas.forEach((el, id) => {
        if (el.hidden) return;
        this.bolhaMedidas.set(id, {
          w: el.offsetWidth || 120,
          h: el.offsetHeight || 36
        });
      });
    }

    _estaNaVisao(agente) {
      if (this.visao === "predio") return true;
      if (this.visao === "terreo") return podeIrParaCoffeeBreak(agente);
      return timeDe(agente) === this.visao;
    }

    _mesaPara(p) {
      return this.visao === "predio" ? p.perfil.mesaPredio : p.perfil.mesaAndar;
    }

    _obterPerfil(agente) {
      if (PERFIS_CONHECIDOS[agente.id]) return PERFIS_CONHECIDOS[agente.id];
      const h = hashString(agente.id || agente.funcao || "x");
      const time = timeDe(agente);
      const idx = this.extrasUsados[time];
      this.extrasUsados[time] += 1;
      const poolP = time === "viewz" ? MESAS_EXTRA_VIEWZ_PREDIO : time === "clipfy" ? MESAS_EXTRA_CLIPFY_PREDIO : MESAS_EXTRA_FRUTAS_PREDIO;
      const poolA = time === "viewz" ? MESAS_EXTRA_VIEWZ_ANDAR : time === "clipfy" ? MESAS_EXTRA_CLIPFY_ANDAR : MESAS_EXTRA_FRUTAS_ANDAR;
      const baseP = poolP[idx % poolP.length];
      const baseA = poolA[idx % poolA.length];
      return {
        nomeCurto: nomeCurtoDe(agente),
        cor: CORES_FALLBACK[h % CORES_FALLBACK.length],
        corEscura: "#3d2a1c",
        cabelo: "#241913",
        pele: PELE_FALLBACK[(h >> 3) % PELE_FALLBACK.length],
        acessorio: ACESSORIOS_FALLBACK[(h >> 5) % ACESSORIOS_FALLBACK.length],
        mesaPredio: { x: baseP.x, y: baseP.y },
        mesaAndar: { x: baseA.x, y: baseA.y }
      };
    }

    _slotLivre(lista, id) {
      const usados = new Set();
      this.personagens.forEach((outro, outroId) => {
        if (outroId === id || !outro.slotAlvo) return;
        if (this.visao === "predio" && !outro.noTerreoPredio) return;
        if (this.visao !== "predio" && !this._estaNaVisao(outro.agente)) return;
        usados.add(outro.slotAlvo);
      });
      const livres = [];
      for (let i = 0; i < lista.length; i++) {
        const key = lista[i].x + "," + lista[i].y;
        if (!usados.has(key)) livres.push(lista[i]);
      }
      if (livres.length === 0) return null;
      const pick = livres[Math.floor(Math.random() * livres.length)];
      return { x: pick.x, y: pick.y, slot: pick.x + "," + pick.y };
    }

    _podeIrTerreoPredio(agente) {
      if (!podeIrParaCoffeeBreak(agente)) return false;
      const t = timeDe(agente);
      let countMesmoTime = 0;
      let totalTerreo = 0;
      this.personagens.forEach((outro) => {
        if (!outro.noTerreoPredio || outro.agente.id === agente.id) return;
        totalTerreo += 1;
        if (timeDe(outro.agente) === t) countMesmoTime += 1;
      });
      return totalTerreo < 4 && countMesmoTime < 2;
    }

    _alocarNoPredio(p) {
      if (this._podeIrTerreoPredio(p.agente)) {
        const slot = this._slotLivre(SLOTS_TERREO_PREDIO, p.agente.id);
        if (slot) {
          p.noTerreoPredio = true;
          p.slotAlvo = slot.slot;
          return { x: slot.x, y: slot.y };
        }
      }
      p.noTerreoPredio = false;
      p.slotAlvo = null;
      return { x: p.perfil.mesaPredio.x, y: p.perfil.mesaPredio.y + 6 };
    }

    _pontoInicial(p, idx) {
      if (this.visao === "predio") return this._alocarNoPredio(p);
      if (this.visao === "terreo") {
        p.noTerreoPredio = false;
        const slot = this._slotLivre(SLOTS_TERREO_ANDAR, p.agente.id);
        p.slotAlvo = slot ? slot.slot : null;
        return slot || { x: SLOTS_TERREO_ANDAR[idx % SLOTS_TERREO_ANDAR.length].x, y: 368 };
      }

      const mesa = p.perfil.mesaAndar;
      p.noTerreoPredio = false;
      const estado = p.agente.estado;
      if (estado === "esperando_aprovacao") {
        const s = this._slotLivre(PONTOS_APROVACAO_ANDAR, p.agente.id);
        p.slotAlvo = s ? s.slot : null;
        return s || { x: PONTOS_APROVACAO_ANDAR[idx % PONTOS_APROVACAO_ANDAR.length].x, y: 594 };
      }
      if (estado === "bloqueado") {
        const s = this._slotLivre(PONTOS_BLOQUEADO_ANDAR, p.agente.id);
        p.slotAlvo = s ? s.slot : null;
        return s || { x: PONTOS_BLOQUEADO_ANDAR[idx % PONTOS_BLOQUEADO_ANDAR.length].x, y: 594 };
      }
      p.slotAlvo = null;
      return { x: mesa.x, y: mesa.y + 10 };
    }

    setVisao(novaVisao) {
      const validas = ["predio", "frutas", "viewz", "clipfy", "terreo"];
      const valida = validas.indexOf(novaVisao) >= 0 ? novaVisao : "predio";
      if (valida === this.visao) return;
      this.visao = valida;
      this.hoverId = null;
      this.hoverGato = null;
      this.hoverAndar = null;
      this.hoverProp = null;
      this.particulas = [];

      this.camadaBolhas.classList.toggle("visao-predio", valida === "predio");
      this.camadaBolhas.classList.toggle("visao-andar", valida !== "predio");
      this.palco.classList.toggle("modo-predio", valida === "predio");
      this._ajustarTamanho();

      this.personagens.forEach((p) => {
        p.filaRota = [];
        p.slotAlvo = null;
        p.noTerreoPredio = false;
        p.visitaQuadro = false;
        p.noDestino = true;
        p.pulo = 0;
        p.velPulo = 0;
        p.timerComportamento = 6 + Math.random() * 6;
      });

      let idx = 0;
      this.personagens.forEach((p) => {
        if (this._estaNaVisao(p.agente)) {
          const start = this._pontoInicial(p, idx);
          p.x = start.x;
          p.y = start.y;
          idx += 1;
        }
        this._atualizarVisibilidadeBolha(p);
      });

      this.gatos.forEach((g) => {
        const pos = this._posInicialGato(g);
        g.x = pos.x;
        g.y = pos.y;
        g.pose = "andando";
        g.pulo = 0;
        g.velPulo = 0;
        g.carinhoTimer = 0;
        this._proximoDestinoGato(g);
      });

      this._medirBolhas();
      this._atualizarPosicaoBolhas();
    }

    setAgentes(agentes) {
      const lista = Array.isArray(agentes) ? agentes : [];
      const idsPresentes = new Set();
      this.ordemIds = [];

      lista.forEach((agente, idx) => {
        const id = agente.id;
        if (!id) return;
        idsPresentes.add(id);
        this.ordemIds.push(id);

        let p = this.personagens.get(id);
        if (!p) {
          const perfil = this._obterPerfil(agente);
          p = {
            agente: Object.assign({}, agente),
            perfil: perfil,
            x: perfil.mesaPredio.x,
            y: perfil.mesaPredio.y + 6,
            olhandoDir: 1,
            filaRota: [],
            slotAlvo: null,
            noTerreoPredio: false,
            velocidade: 70,
            noDestino: true,
            visitaQuadro: false,
            timerComportamento: 5 + Math.random() * 7,
            faseCaminhada: Math.random() * Math.PI * 2,
            fasePiscar: 1.5 + Math.random() * 4,
            piscando: false,
            pulo: 0,
            velPulo: 0,
            timerFaisca: Math.random() * 0.8,
            opacidade: 1,
            estadoAnterior: agente.estado
          };
          const start = this._pontoInicial(p, idx);
          p.x = start.x;
          p.y = start.y;
          this.personagens.set(id, p);
          this._criarOuAtualizarBolha(p);
        } else {
          const estadoMudou = p.agente.estado !== agente.estado;
          p.estadoAnterior = p.agente.estado;
          p.agente = Object.assign({}, agente);
          if (estadoMudou) this._aoMudarEstado(p, idx);
          this._criarOuAtualizarBolha(p);
        }
      });

      Array.from(this.personagens.keys()).forEach((id) => {
        if (!idsPresentes.has(id)) {
          this.personagens.delete(id);
          this.bolhaMedidas.delete(id);
          const el = this.bolhas.get(id);
          if (el) {
            el.remove();
            this.bolhas.delete(id);
          }
        }
      });

      this._medirBolhas();
      this._atualizarPosicaoBolhas();
    }

    _aoMudarEstado(p, idx) {
      p.visitaQuadro = false;
      p.pulo = 0.01;
      p.velPulo = -145;
      p.timerComportamento = 7 + Math.random() * 7;

      const estado = p.agente.estado;
      if (estado === "concluido" && this._estaNaVisao(p.agente)) {
        this.celebrar(p.agente.id);
      }

      if (this.visao === "predio") {
        const pos = this._alocarNoPredio(p);
        p.x = pos.x;
        p.y = pos.y;
        p.filaRota = [];
        p.noDestino = true;
        this._atualizarVisibilidadeBolha(p);
        return;
      }

      this._atualizarVisibilidadeBolha(p);
      if (this.visao === "terreo") {
        if (this._estaNaVisao(p.agente)) {
          const slot = this._slotLivre(SLOTS_TERREO_ANDAR, p.agente.id);
          p.slotAlvo = slot ? slot.slot : null;
          p.x = slot ? slot.x : SLOTS_TERREO_ANDAR[idx % SLOTS_TERREO_ANDAR.length].x;
          p.y = slot ? slot.y : 368;
          p.filaRota = [];
          p.noDestino = true;
        }
        return;
      }

      if (!this._estaNaVisao(p.agente)) return;
      const mesa = p.perfil.mesaAndar;
      if (estado === "esperando_aprovacao") {
        const s = this._slotLivre(PONTOS_APROVACAO_ANDAR, p.agente.id);
        p.slotAlvo = s ? s.slot : null;
        p.velocidade = 116;
        this._definirDestino(p, s ? s.x : 695, s ? s.y : 594);
      } else if (estado === "bloqueado") {
        const s = this._slotLivre(PONTOS_BLOQUEADO_ANDAR, p.agente.id);
        p.slotAlvo = s ? s.slot : null;
        p.velocidade = 122;
        this._definirDestino(p, s ? s.x : 1025, s ? s.y : 594);
      } else {
        p.slotAlvo = null;
        p.velocidade = estado === "trabalhando" ? 130 : 76;
        this._definirDestino(p, mesa.x, mesa.y + 10);
      }
    }

    _definirDestino(p, bx, by) {
      if (this.visao === "predio" || this.visao === "terreo") {
        p.filaRota = [{ x: bx, y: by }];
      } else {
        p.filaRota = calcularRotaAndar(p.x, p.y, bx, by);
      }
      p.noDestino = p.filaRota.length === 0;
    }

    celebrar(id) {
      const p = this.personagens.get(id);
      if (!p || !this._estaNaVisao(p.agente)) return;
      for (let i = 0; i < 20; i++) {
        this.particulas.push(criarParticulaConfete(p.x, p.y));
      }
      p.velPulo = -170;
    }

    focar(id) {
      const p = this.personagens.get(id);
      if (!p || !this._estaNaVisao(p.agente)) return;
      p.velPulo = -135;
      p.pulo = -1;
    }

    selecionar(id) {
      this.selecionadoId = id || null;
      this.bolhas.forEach((el, bId) => {
        el.classList.toggle("selecionada", bId === this.selecionadoId);
      });
    }

    setFiltroVisiveis(setOfIds) {
      this.filtroVisiveis = setOfIds || null;
      this.bolhas.forEach((el, bId) => {
        const oculto = this.filtroVisiveis !== null && !this.filtroVisiveis.has(bId);
        el.classList.toggle("esmaecida", oculto);
      });
    }

    setModoBolhas(compacto) {
      this.bolhasCompactas = Boolean(compacto);
      this.camadaBolhas.classList.toggle("modo-completo", !this.bolhasCompactas);
      this.camadaBolhas.classList.toggle("modo-compacto", this.bolhasCompactas);
      this._medirBolhas();
      this._atualizarPosicaoBolhas();
    }

    _atualizarVisibilidadeBolha(p) {
      const el = this.bolhas.get(p.agente.id);
      if (!el) return;
      el.hidden = !this._estaNaVisao(p.agente);
    }

    _criarOuAtualizarBolha(p) {
      const id = p.agente.id;
      const estado = ESTADO_META[p.agente.estado] ? p.agente.estado : "parado";
      const meta = ESTADO_META[estado];

      let el = this.bolhas.get(id);
      if (!el) {
        el = document.createElement("button");
        el.type = "button";
        el.className = "bolha-agente";
        el.setAttribute("data-agente-id", id);

        const topo = document.createElement("span");
        topo.className = "bolha-topo";
        const icone = document.createElement("span");
        icone.className = "bolha-icone";
        const nome = document.createElement("span");
        nome.className = "bolha-nome";
        topo.appendChild(icone);
        topo.appendChild(nome);

        const texto = document.createElement("span");
        texto.className = "bolha-texto";
        el.appendChild(topo);
        el.appendChild(texto);

        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this.focar(id);
          this.onSelectAgent(id);
        });
        el.addEventListener("pointerenter", () => {
          this.hoverId = id;
        });
        el.addEventListener("pointerleave", () => {
          if (this.hoverId === id) this.hoverId = null;
        });

        this.camadaBolhas.appendChild(el);
        this.bolhas.set(id, el);
      }

      el.className = "bolha-agente estado-" + estado;
      if (id === this.selecionadoId) el.classList.add("selecionada");
      if (this.filtroVisiveis !== null && !this.filtroVisiveis.has(id)) {
        el.classList.add("esmaecida");
      }
      el.hidden = !this._estaNaVisao(p.agente);

      const texto = textoBolhaDe(p.agente);
      el.querySelector(".bolha-icone").textContent = meta.icone;
      el.querySelector(".bolha-nome").textContent = p.perfil.nomeCurto;
      el.querySelector(".bolha-texto").textContent = texto;
      el.title = p.agente.funcao + " — " + meta.rotulo + ": " + texto;
      el.setAttribute("aria-label", p.agente.funcao + ", " + meta.rotulo + ". " + texto);
    }

    _tratarHover(e) {
      const pt = this._eventoParaMundo(e);
      const hitChar = this._encontrarPersonagem(pt.x, pt.y);
      if (hitChar) {
        this.hoverId = hitChar;
        this.hoverGato = null;
        this.hoverAndar = null;
        this.hoverProp = null;
        this.canvas.style.cursor = "pointer";
        return;
      }
      this.hoverId = null;

      const hitGato = this._encontrarGato(pt.x, pt.y);
      if (hitGato) {
        this.hoverGato = hitGato.id;
        this.hoverAndar = null;
        this.hoverProp = null;
        this.canvas.style.cursor = "pointer";
        return;
      }
      this.hoverGato = null;
      this.hoverProp = null;
      this.hoverAndar = null;

      if (this.visao === "predio") {
        if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_FRUTAS)) this.hoverAndar = "frutas";
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_VIEWZ)) this.hoverAndar = "viewz";
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_CLIPFY)) this.hoverAndar = "clipfy";
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_TERREO)) this.hoverAndar = "terreo";
      } else {
        if (dentroCaixa(pt.x, pt.y, CAIXA_ELEVADOR_PORTA)) this.hoverAndar = "elevador";
        else if (dentroCaixa(pt.x, pt.y, this._cantinhoGatoPos(this.visao).caixa)) {
          this.hoverProp = "cantinho_gato";
        } else if (this.visao === "terreo") {
          if (dentroCaixa(pt.x, pt.y, PROP_TV)) this.hoverProp = "tv";
          else if (dentroCaixa(pt.x, pt.y, PROP_SOM)) this.hoverProp = "som";
          else if (dentroCaixa(pt.x, pt.y, PROP_CAFE)) this.hoverProp = "cafe";
          else if (dentroCaixa(pt.x, pt.y, PROP_ARCADE)) this.hoverProp = "arcade";
        } else {
          const tvAndar = this.visao === "frutas" ? PROP_TV_FRUTAS : this.visao === "viewz" ? PROP_TV_VIEWZ : PROP_TV_CLIPFY;
          if (dentroCaixa(pt.x, pt.y, tvAndar)) this.hoverProp = "tv_andar";
          else if (dentroCaixa(pt.x, pt.y, CAIXA_PORTAL_TERREO)) this.hoverProp = "ir_terreo";
        }
      }
      this.canvas.style.cursor = (this.hoverAndar || this.hoverProp) ? "pointer" : "default";
    }

    _tratarClique(e) {
      const pt = this._eventoParaMundo(e);
      const hitChar = this._encontrarPersonagem(pt.x, pt.y);
      if (hitChar) {
        this.focar(hitChar);
        this.onSelectAgent(hitChar);
        return;
      }

      const hitGato = this._encontrarGato(pt.x, pt.y);
      if (hitGato) {
        this._acariciarGato(hitGato);
        return;
      }

      if (this.visao === "predio") {
        if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_FRUTAS)) this.onSelectFloor("frutas");
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_VIEWZ)) this.onSelectFloor("viewz");
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_CLIPFY)) this.onSelectFloor("clipfy");
        else if (dentroCaixa(pt.x, pt.y, CAIXA_ANDAR_TERREO)) this.onSelectFloor("terreo");
        return;
      }

      if (dentroCaixa(pt.x, pt.y, CAIXA_ELEVADOR_PORTA)) {
        this.onSelectFloor("predio");
        return;
      }

      if (dentroCaixa(pt.x, pt.y, this._cantinhoGatoPos(this.visao).caixa)) {
        this._servirPetiscoGato(this.visao);
        return;
      }

      if (this.visao === "terreo") {
        if (dentroCaixa(pt.x, pt.y, PROP_TV)) this.ciclarTV();
        else if (dentroCaixa(pt.x, pt.y, PROP_SOM)) this.ciclarSom();
        else if (dentroCaixa(pt.x, pt.y, PROP_CAFE)) this.passarCafe();
        else if (dentroCaixa(pt.x, pt.y, PROP_ARCADE)) this.alternarArcade();
      } else {
        const tvAndar = this.visao === "frutas" ? PROP_TV_FRUTAS : this.visao === "viewz" ? PROP_TV_VIEWZ : PROP_TV_CLIPFY;
        if (dentroCaixa(pt.x, pt.y, tvAndar)) this.ciclarTVAndar(this.visao);
        else if (dentroCaixa(pt.x, pt.y, CAIXA_PORTAL_TERREO)) this.onSelectFloor("terreo");
      }
    }

    _eventoParaMundo(e) {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * WORLD_W,
        y: ((e.clientY - rect.top) / rect.height) * this._worldH()
      };
    }

    _encontrarPersonagem(mx, my) {
      let melhor = null;
      let melhorDist = this.visao === "predio" ? 26 : 38;
      this.personagens.forEach((p, id) => {
        if (!this._estaNaVisao(p.agente)) return;
        const d = Math.hypot(mx - p.x, my - (p.y - 16));
        if (d < melhorDist) {
          melhorDist = d;
          melhor = id;
        }
      });
      return melhor;
    }

    _gatoNaVisao(g) {
      return this.visao === "predio" || this.visao === g.andar;
    }

    _posInicialGato(g) {
      if (this.visao === "predio") {
        if (g.andar === "frutas") return { x: 350, y: 214 };
        if (g.andar === "viewz") return { x: 520, y: 414 };
        if (g.andar === "clipfy") return { x: 420, y: 614 };
        return { x: 600, y: 814 };
      }
      if (this.visao === "terreo") return { x: 380, y: 428 };
      return { x: 340, y: 406 };
    }

    _cantinhoGatoPos(andar, visaoOverride) {
      const v = visaoOverride || this.visao;
      if (v === "predio") {
        if (andar === "frutas") {
          return {
            cama: { x: 1062, y: 218 }, agua: { x: 1092, y: 222 }, comida: { x: 1110, y: 222 },
            caixa: { x: 1038, y: 200, w: 90, h: 32 }, corCama: "#b56945"
          };
        }
        if (andar === "viewz") {
          return {
            cama: { x: 1062, y: 418 }, agua: { x: 1092, y: 422 }, comida: { x: 1110, y: 422 },
            caixa: { x: 1038, y: 400, w: 90, h: 32 }, corCama: "#4d6953"
          };
        }
        if (andar === "clipfy") {
          return {
            cama: { x: 1062, y: 618 }, agua: { x: 1092, y: 622 }, comida: { x: 1110, y: 622 },
            caixa: { x: 1038, y: 600, w: 90, h: 32 }, corCama: "#3f5d7a"
          };
        }
        return {
          cama: { x: 1062, y: 818 }, agua: { x: 1092, y: 822 }, comida: { x: 1110, y: 822 },
          caixa: { x: 1038, y: 800, w: 90, h: 32 }, corCama: "#8c5e3a"
        };
      }
      if (v === "terreo") {
        return {
          cama: { x: 82, y: 440 }, agua: { x: 120, y: 446 }, comida: { x: 144, y: 446 },
          caixa: { x: 50, y: 416, w: 114, h: 52 }, corCama: "#8c5e3a"
        };
      }
      return {
        cama: { x: 1068, y: 406 }, agua: { x: 1110, y: 412 }, comida: { x: 1134, y: 412 },
        caixa: { x: 1036, y: 382, w: 120, h: 48 }, corCama: v === "frutas" ? "#b56945" : v === "clipfy" ? "#3f5d7a" : "#4d6953"
      };
    }

    _servirPetiscoGato(andar) {
      const g = this.gatos.find((item) => item.andar === andar);
      if (!g) return;
      const cantinho = this._cantinhoGatoPos(andar);
      g.alvoX = cantinho.comida.x - 10;
      g.alvoY = cantinho.comida.y + 4;
      g.alvoTipo = "potinho";
      g.pose = "andando";
      g.carinhoTimer = 2.6;
      if (this.som && typeof this.som.tocarMiau === "function") {
        this.som.tocarMiau();
      }
      this._emitirEmoji(cantinho.agua.x, cantinho.agua.y - 14, "💧");
      this._emitirEmoji(cantinho.comida.x, cantinho.comida.y - 18, "🍖");
      this.onInteracaoTerreo({
        tipo: "gato",
        ator: "🐱 " + g.nome,
        mensagem: "Ração e água fresquinha servidas para " + g.nome + "!",
        estado: this.getEstadoInterativo()
      });
    }

    _proximoDestinoGato(g) {
      const cantinho = this._cantinhoGatoPos(g.andar);
      const r = Math.random();
      if (r < 0.28) {
        g.alvoX = cantinho.cama.x;
        g.alvoY = cantinho.cama.y + 1;
        g.alvoTipo = "cama";
        return;
      }
      if (r < 0.52) {
        g.alvoX = cantinho.comida.x - 10;
        g.alvoY = cantinho.comida.y + 4;
        g.alvoTipo = "potinho";
        return;
      }
      g.alvoTipo = "passeio";
      if (this.visao === "predio") {
        const baseY = g.andar === "frutas" ? 216 : g.andar === "viewz" ? 416 : g.andar === "clipfy" ? 616 : 816;
        g.alvoX = 165 + Math.random() * 870;
        g.alvoY = baseY + (Math.random() - 0.5) * 10;
        return;
      }
      if (this.visao === "terreo") {
        // Caminho aberto no tapete entre os sofás e mesas (longe do Arcade em x>=890)
        g.alvoX = 175 + Math.random() * 665;
        g.alvoY = 408 + Math.random() * 52;
        return;
      }
      if (Math.random() > 0.38) {
        g.alvoX = 120 + Math.random() * 900;
        g.alvoY = 392 + Math.random() * 30;
      } else {
        g.alvoX = 120 + Math.random() * 410;
        g.alvoY = 588 + Math.random() * 26;
      }
    }

    _encontrarGato(mx, my) {
      const raio = this.visao === "predio" ? 24 : 30;
      for (let i = 0; i < this.gatos.length; i++) {
        const g = this.gatos[i];
        if (!this._gatoNaVisao(g)) continue;
        if (Math.hypot(mx - g.x, my - (g.y - 8)) < raio) return g;
      }
      return null;
    }

    _acariciarGato(g) {
      g.pose = "sentado";
      g.timerEstado = 3.2;
      g.pulo = -1;
      g.velPulo = -130;
      g.carinhoTimer = 2.4;
      if (this.som && typeof this.som.tocarMiau === "function") {
        this.som.tocarMiau();
      }
      const emojis = ["💛", "❤️", "🐾", "✨"];
      for (let i = 0; i < 4; i++) {
        this._emitirEmoji(g.x + (Math.random() - 0.5) * 26, g.y - 20 - i * 4, emojis[i % emojis.length]);
      }
      const rotuloAndar = g.andar === "frutas" ? "2º Andar" : g.andar === "viewz" ? "1º Andar" : "Térreo";
      this.onInteracaoTerreo({
        tipo: "gato",
        ator: "🐱 " + g.nome,
        mensagem: "Carinho em " + g.nome + " (" + rotuloAndar + ") — miau!",
        estado: this.getEstadoInterativo()
      });
    }

    _atualizarGatos(dt) {
      const vel = this.visao === "predio" ? 42 : 52;
      for (let i = 0; i < this.gatos.length; i++) {
        const g = this.gatos[i];
        if (!this._gatoNaVisao(g)) continue;

        if (g.carinhoTimer > 0) g.carinhoTimer = Math.max(0, g.carinhoTimer - dt);

        if (g.pulo < 0 || g.velPulo !== 0) {
          g.pulo += g.velPulo * dt;
          g.velPulo += 640 * dt;
          if (g.pulo >= 0) {
            g.pulo = 0;
            g.velPulo = 0;
          }
        }

        g.fasePiscar -= dt;
        if (g.piscando && g.fasePiscar <= 0) {
          g.piscando = false;
          g.fasePiscar = 2.8 + Math.random() * 4.2;
        } else if (!g.piscando && g.fasePiscar <= 0) {
          g.piscando = true;
          g.fasePiscar = 0.14;
        }

        if (g.pose === "andando") {
          const dx = g.alvoX - g.x;
          const dy = g.alvoY - g.y;
          const dist = Math.hypot(dx, dy);
          const passo = vel * dt;
          if (dist <= passo) {
            g.x = g.alvoX;
            g.y = g.alvoY;
            if (g.alvoTipo === "cama") {
              g.pose = "dormindo";
              g.timerEstado = 5 + Math.random() * 4;
            } else if (g.alvoTipo === "potinho") {
              g.pose = "comendo";
              g.dir = 1;
              g.timerEstado = 4 + Math.random() * 3;
            } else {
              g.pose = Math.random() < 0.6 ? "sentado" : "dormindo";
              g.timerEstado = 3.5 + Math.random() * 4;
            }
          } else {
            g.x += (dx / dist) * passo;
            g.y += (dy / dist) * passo;
            if (Math.abs(dx) > 1.2) g.dir = dx >= 0 ? 1 : -1;
            g.fasePasso += dt * 7.8;
          }
        } else {
          g.timerEstado -= dt;
          if (g.pose === "dormindo") {
            g.timerZ -= dt;
            if (g.timerZ <= 0) {
              g.timerZ = 1.25 + Math.random() * 0.4;
              this.particulas.push({
                tipo: "nota",
                texto: "z",
                x: g.x + (g.dir > 0 ? 8 : -8),
                y: g.y - 16,
                vx: 5,
                vy: -16,
                tam: this.visao === "predio" ? 9 : 11,
                cor: "#f4dfbe",
                vida: 1.2,
                maxVida: 1.2
              });
            }
          } else if (g.pose === "comendo") {
            g.timerZ -= dt;
            if (g.timerZ <= 0) {
              g.timerZ = 1.5 + Math.random() * 0.6;
              this._emitirEmoji(g.x + 12, g.y - 12, Math.random() > 0.45 ? "💧" : "🍖");
            }
          }
          if (g.timerEstado <= 0) {
            this._proximoDestinoGato(g);
            g.pose = "andando";
          }
        }
      }
    }

    _iniciarLoop() {
      const step = (agora) => {
        if (this.destruido) return;
        const dt = Math.min(0.05, Math.max(0.001, (agora - this.ultimoFrame) / 1000));
        this.ultimoFrame = agora;
        this.tempo += dt;

        this._atualizar(dt);
        this._desenhar();
        this._atualizarPosicaoBolhas();

        this.rafId = requestAnimationFrame(step);
      };
      this.rafId = requestAnimationFrame(step);
    }

    _atualizar(dt) {
      const somEst = this._somEstado();

      let alvoElevY = 112;
      if (this.hoverAndar === "terreo" || this.visao === "terreo") alvoElevY = 710;
      else if (this.hoverAndar === "clipfy" || this.visao === "clipfy") alvoElevY = 510;
      else if (this.hoverAndar === "viewz" || this.visao === "viewz") alvoElevY = 310;
      this.elevadorY += (alvoElevY - this.elevadorY) * Math.min(1, dt * 6.5);

      if (this.cafePreparando > 0) this.cafePreparando = Math.max(0, this.cafePreparando - dt);

      if (somEst.tocando && !somEst.mudo && (this.visao === "terreo" || this.visao === "predio")) {
        this.timerNota -= dt;
        if (this.timerNota <= 0) {
          this.timerNota = 0.65;
          if (this.visao === "terreo") {
            this.particulas.push({
              tipo: "nota",
              texto: Math.random() > 0.5 ? "♪" : "♫",
              x: 600 + (Math.random() - 0.5) * 180,
              y: 120,
              vx: (Math.random() - 0.5) * 26,
              vy: -30 - Math.random() * 14,
              tam: 15,
              cor: "#ffcf75",
              vida: 1.5,
              maxVida: 1.5
            });
          } else {
            this.particulas.push({
              tipo: "nota",
              texto: "♪",
              x: 1020 + (Math.random() - 0.5) * 40,
              y: 700,
              vx: (Math.random() - 0.5) * 16,
              vy: -22,
              tam: 12,
              cor: "#ffcf75",
              vida: 1.2,
              maxVida: 1.2
            });
          }
        }
      }

      const multVapor = this.cafePreparando > 0 ? 1.8 : 1;
      for (let i = 0; i < this.vapores.length; i++) {
        const v = this.vapores[i];
        v.vida += dt * multVapor;
        v.y -= v.vy * dt * multVapor;
        v.x += Math.sin(this.tempo * 2 + v.fase) * v.drift * dt;
        if (v.vida >= v.maxVida) this.vapores[i] = this._novoVapor(0);
      }

      for (let i = this.particulas.length - 1; i >= 0; i--) {
        const pt = this.particulas[i];
        pt.vida -= dt;
        if (pt.vida <= 0) {
          this.particulas.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.tipo === "confete") {
          pt.vy += 260 * dt;
          pt.vx *= 0.985;
          pt.rot += pt.vrot * dt;
        }
      }

      this.personagens.forEach((p, id) => {
        if (!this._estaNaVisao(p.agente)) return;

        const visivel = this.filtroVisiveis === null || this.filtroVisiveis.has(id);
        const alvoOp = visivel ? 1 : 0.22;
        p.opacidade += (alvoOp - p.opacidade) * Math.min(1, dt * 8);

        if (p.pulo < 0 || p.velPulo !== 0) {
          p.pulo += p.velPulo * dt;
          p.velPulo += 680 * dt;
          if (p.pulo >= 0) {
            p.pulo = 0;
            p.velPulo = 0;
          }
        }

        p.fasePiscar -= dt;
        if (p.piscando && p.fasePiscar <= 0) {
          p.piscando = false;
          p.fasePiscar = 2.4 + Math.random() * 3.8;
        } else if (!p.piscando && p.fasePiscar <= 0) {
          p.piscando = true;
          p.fasePiscar = 0.14;
        }

        if (p.filaRota.length > 0) {
          const alvo = p.filaRota[0];
          const dx = alvo.x - p.x;
          const dy = alvo.y - p.y;
          const dist = Math.hypot(dx, dy);
          const passo = p.velocidade * dt;
          if (dist <= passo) {
            p.x = alvo.x;
            p.y = alvo.y;
            p.filaRota.shift();
            if (p.filaRota.length === 0) p.noDestino = true;
          } else {
            p.x += (dx / dist) * passo;
            p.y += (dy / dist) * passo;
            if (Math.abs(dx) > 1.5) p.olhandoDir = dx >= 0 ? 1 : -1;
            p.faseCaminhada += dt * (p.velocidade / 9.2);
          }
        } else {
          p.noDestino = true;
        }

        const estado = p.agente.estado;
        const mesa = this._mesaPara(p);

        if (this.visao !== "terreo" && estado === "trabalhando" && p.noDestino && !p.visitaQuadro && !p.noTerreoPredio) {
          p.timerFaisca -= dt;
          if (p.timerFaisca <= 0) {
            p.timerFaisca = 1.2 + Math.random() * 1.4;
            this.particulas.push({
              tipo: "faisca",
              x: mesa.x + (Math.random() - 0.5) * 28,
              y: mesa.y - 22,
              vx: (Math.random() - 0.5) * 12,
              vy: -15 - Math.random() * 12,
              cor: "#ffcf70",
              tam: 2.1,
              vida: 0.75,
              maxVida: 0.75
            });
          }
        } else if (this.visao !== "terreo" && estado === "bloqueado" && p.noDestino) {
          p.timerFaisca -= dt;
          if (p.timerFaisca <= 0) {
            p.timerFaisca = 1.4;
            this.particulas.push({
              tipo: "alerta",
              x: p.x + 12,
              y: p.y - 34,
              vx: 4,
              vy: -20,
              cor: "#ff7266",
              tam: 12,
              vida: 0.9,
              maxVida: 0.9
            });
          }
        }

        p.timerComportamento -= dt;
        if (this.visao === "predio") {
          if (p.noDestino && p.timerComportamento <= 0) {
            if (p.noTerreoPredio && p.slotAlvo) {
              const partes = p.slotAlvo.split(",").map(Number);
              p.velocidade = 26;
              this._definirDestino(p, partes[0] + (Math.random() - 0.5) * 24, partes[1]);
              p.timerComportamento = 5.5 + Math.random() * 5;
            } else {
              p.velocidade = 24;
              this._definirDestino(p, mesa.x + (Math.random() - 0.5) * 24, mesa.y + 6);
              p.timerComportamento = 6 + Math.random() * 5;
            }
          }
        } else if (this.visao === "terreo") {
          if (p.noDestino && p.timerComportamento <= 0) {
            const livre = this._slotLivre(SLOTS_TERREO_ANDAR, id);
            if (livre) {
              p.slotAlvo = livre.slot;
              p.velocidade = 64;
              this._definirDestino(p, livre.x, livre.y);
            }
            p.timerComportamento = 11 + Math.random() * 8;
          }
        } else {
          if (estado === "trabalhando" && p.noDestino && p.timerComportamento <= 0) {
            if (!p.visitaQuadro) {
              p.visitaQuadro = true;
              p.velocidade = 78;
              const propX = (this.visao === "viewz" || this.visao === "clipfy") ? 815 + (Math.random() - 0.5) * 50 : 175 + (Math.random() - 0.5) * 30;
              const propY = (this.visao === "viewz" || this.visao === "clipfy") ? 132 : 138;
              this._definirDestino(p, propX, propY);
              p.timerComportamento = 3.2 + Math.random() * 1.8;
            } else {
              p.visitaQuadro = false;
              p.velocidade = 112;
              this._definirDestino(p, mesa.x, mesa.y + 10);
              p.timerComportamento = 14 + Math.random() * 9;
            }
          }
        }
      });

      this._atualizarGatos(dt);
      this._atualizarClimaEvento(dt);
    }

    setEvento(eventoObj) {
      if (!eventoObj || !eventoObj.id) return;
      this.evento = eventoObj;
      this._inicializarClima();
    }

    setAmbiente(estacaoObj, periodoObj) {
      if (estacaoObj && estacaoObj.id) {
        this.estacao = estacaoObj;
      }
      if (periodoObj && periodoObj.id) {
        this.periodoDia = periodoObj;
      }
    }

    _inicializarClima() {
      this.particulasClima = [];
      const tipo = this.evento && this.evento.particula;
      if (!tipo) return;
      const qtd = tipo === "neve" ? 36 : tipo === "confete" ? 26 : tipo === "morcegos" ? 5 : tipo === "baloes" ? 6 : 18;
      for (let i = 0; i < qtd; i++) {
        this.particulasClima.push(this._novaParticulaClima(tipo, true));
      }
    }

    _novaParticulaClima(tipo, aleatorioY) {
      const wh = this._worldH();
      const x = tipo === "baloes"
        ? (Math.random() < 0.5 ? 20 + Math.random() * 68 : WORLD_W - 88 + Math.random() * 68)
        : Math.random() * WORLD_W;
      const y = aleatorioY ? Math.random() * wh : (tipo === "brasas" || tipo === "baloes" ? wh + 16 : -14);
      const paletaConfete = ["#ff6b9d", "#ffca57", "#4ad6b8", "#8c7aff", "#66d98c"];
      const paletaPastel = ["#f7b5ca", "#b9e8d3", "#fbe29f", "#c9c4f7"];
      return {
        tipo: tipo,
        x: x,
        y: y,
        vx: tipo === "morcegos" ? (Math.random() < 0.5 ? 42 : -42) : (Math.random() - 0.5) * 20,
        vy: tipo === "brasas" ? -(18 + Math.random() * 20)
          : tipo === "baloes" ? -(20 + Math.random() * 14)
            : tipo === "fogos" ? 0
              : 18 + Math.random() * 24,
        tam: tipo === "neve" ? 1.6 + Math.random() * 2.2 : 3 + Math.random() * 2.5,
        fase: Math.random() * Math.PI * 2,
        cor: tipo === "confete" || tipo === "baloes"
          ? paletaConfete[Math.floor(Math.random() * paletaConfete.length)]
          : tipo === "petalas"
            ? paletaPastel[Math.floor(Math.random() * paletaPastel.length)]
            : tipo === "brasas"
              ? "#ffb85c"
              : tipo === "fogos"
                ? (Math.random() > 0.4 ? "#ffe49e" : "#ffffff")
                : "#f4f8ff",
        vida: 1 + Math.random() * 2,
        maxVida: 3
      };
    }

    _atualizarClimaEvento(dt) {
      const tipo = this.evento && this.evento.particula;
      if (!tipo) return;
      const wh = this._worldH();
      for (let i = 0; i < this.particulasClima.length; i++) {
        const pt = this.particulasClima[i];
        if (tipo === "fogos" || tipo === "estrelas") {
          pt.vida -= dt;
          if (pt.vida <= 0) {
            pt.x = 60 + Math.random() * (WORLD_W - 120);
            pt.y = tipo === "fogos" ? 26 + Math.random() * 150 : 20 + Math.random() * (wh - 40);
            pt.maxVida = 1.4 + Math.random() * 1.4;
            pt.vida = pt.maxVida;
          }
          continue;
        }
        pt.x += (pt.vx + Math.sin(this.tempo * 1.4 + pt.fase) * (tipo === "morcegos" ? 12 : 8)) * dt;
        pt.y += (tipo === "morcegos" ? Math.sin(this.tempo * 3.5 + pt.fase) * 14 : pt.vy) * dt;
        const foraBaixo = pt.y > wh + 18;
        const foraCima = pt.y < -26;
        const foraLado = pt.x < -30 || pt.x > WORLD_W + 30;
        if ((pt.vy > 0 && foraBaixo) || (pt.vy < 0 && foraCima) || foraLado) {
          this.particulasClima[i] = this._novaParticulaClima(tipo, false);
        }
      }
    }

    _atualizarPosicaoBolhas() {
      const sx = this.scaleX;
      const sy = this.scaleY;
      const maxW = this.larguraCss;
      const maxH = this.alturaCss;
      const offsetCabeca = this.visao === "predio" ? 37 : 50;

      this.personagens.forEach((p, id) => {
        const el = this.bolhas.get(id);
        if (!el || el.hidden) return;
        const med = this.bolhaMedidas.get(id) || { w: 120, h: 34 };
        const halfW = med.w / 2;
        const jitterX = (p.agente.estado === "bloqueado" && p.noDestino)
          ? Math.sin(this.tempo * 28 + hashString(id)) * 1.4
          : 0;
        const rawX = (p.x + jitterX) * sx;
        const rawY = (p.y + p.pulo - offsetCabeca) * sy;
        const clampedX = Math.max(halfW + 6, Math.min(maxW - halfW - 6, rawX));
        const clampedY = Math.max(med.h + 6, Math.min(maxH - 8, rawY));
        el.style.transform =
          "translate3d(" + clampedX.toFixed(1) + "px, " + clampedY.toFixed(1) + "px, 0) translate(-50%, -100%)";
      });
    }

    _contarEstados(time) {
      const c = { total: 0, trabalhando: 0, esperando_aprovacao: 0, concluido: 0, bloqueado: 0, parado: 0 };
      this.personagens.forEach((p) => {
        if (time && timeDe(p.agente) !== time) return;
        c.total += 1;
        if (c[p.agente.estado] !== undefined) c[p.agente.estado] += 1;
      });
      return c;
    }

    _contarCoffeeBreak() {
      let n = 0;
      this.personagens.forEach((p) => {
        if (podeIrParaCoffeeBreak(p.agente)) n += 1;
      });
      return n;
    }

    // =========================================================================
    // COMPONENTES DE CENÁRIO ACONCHEGANTES (REFERÊNCIA: MADEIRA + PLANTAS + ÂMBAR)
    // =========================================================================
    _desenharPisoMadeira(ctx, x, y, w, h, corBase, corFenda) {
      ctx.fillStyle = corBase;
      ctx.fillRect(x, y, w, h);
      const alturaTaba = 16;
      for (let py = y; py < y + h; py += alturaTaba) {
        if (Math.floor((py - y) / alturaTaba) % 2 === 0) {
          ctx.fillStyle = "rgba(255, 224, 180, 0.032)";
          ctx.fillRect(x, py, w, alturaTaba);
        }
        ctx.strokeStyle = corFenda;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, py);
        ctx.lineTo(x + w, py);
        ctx.stroke();
        // Emendas verticais alternadas
        const offset = (Math.floor((py - y) / alturaTaba) % 2) * 58;
        for (let px = x + offset; px < x + w; px += 116) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + alturaTaba);
          ctx.stroke();
        }
      }
    }

    _desenharJanelaFloresta(ctx, x, y, w, h, comFeixeLuz) {
      const est = this.estacao || { id: "verao", arvores: ["#265436", "#377548", "#4d9158"], destaque: "#ffd86b", climaJanela: "vagalumes" };
      const per = this.periodoDia || { id: "noite", ceu: ["#0b1224", "#172645", "#243854"], feixe: "rgba(155, 195, 255, 0.11)", estrelas: 1.0, sol: { visivel: false }, lua: true };
      const seedBase = hashString(Math.round(x) + ":" + Math.round(y));
      const ehNoite = per.id === "noite";
      const ehCrepusculo = per.id === "amanhecer" || per.id === "entardecer";

      // Sombra e moldura de madeira creme
      arredondarRet(ctx, x - 4, y - 4, w + 8, h + 8, 5);
      ctx.fillStyle = "#5c422c";
      ctx.fill();
      arredondarRet(ctx, x, y, w, h, 3);
      ctx.fillStyle = per.ceu[1];
      ctx.fill();

      ctx.save();
      ctx.clip();

      // Céu dinâmico conforme o horário do dia
      const sky = ctx.createLinearGradient(x, y, x, y + h);
      sky.addColorStop(0, per.ceu[0]);
      sky.addColorStop(0.55, per.ceu[1]);
      sky.addColorStop(1, per.ceu[2]);
      ctx.fillStyle = sky;
      ctx.fillRect(x, y, w, h);

      // Leve véu atmosférico da estação durante o dia
      if (!ehNoite) {
        if (est.id === "inverno") {
          ctx.fillStyle = "rgba(218, 232, 240, 0.22)";
          ctx.fillRect(x, y, w, h);
        } else if (est.id === "outono") {
          ctx.fillStyle = "rgba(235, 168, 92, 0.12)";
          ctx.fillRect(x, y, w, h);
        }
      }

      // Estrelas cintilantes (noite, amanhecer e entardecer)
      if (per.estrelas > 0) {
        const qtdEstrelas = Math.max(5, Math.min(10, Math.floor(w / 10)));
        for (let i = 0; i < qtdEstrelas; i++) {
          const sx = x + 6 + ((seedBase + i * 37) % Math.max(8, Math.floor(w - 12)));
          const sy = y + 8 + ((seedBase + i * 19) % Math.max(8, Math.floor(h * 0.48)));
          const twinkle = 0.45 + 0.55 * Math.sin(this.tempo * 2.4 + i * 1.7 + seedBase * 0.1);
          ctx.fillStyle = "rgba(255, 248, 224, " + (per.estrelas * twinkle * 0.9).toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(sx, sy, i % 3 === 0 ? 1.4 : 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Lua cheia/crescente com halo suave à noite
      if (per.lua) {
        const lx = seedBase % 2 === 0 ? x + w * 0.72 : x + w * 0.28;
        const ly = y + h * 0.34;
        const lGlow = ctx.createRadialGradient(lx, ly, 2, lx, ly, Math.min(w, h) * 0.36);
        lGlow.addColorStop(0, "rgba(224, 238, 255, 0.45)");
        lGlow.addColorStop(1, "rgba(180, 210, 255, 0)");
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(lx, ly, Math.min(w, h) * 0.36, 0, Math.PI * 2);
        ctx.fill();

        const rLua = Math.max(4.5, Math.min(8, Math.min(w, h) * 0.11));
        ctx.fillStyle = "#f4f6fb";
        ctx.beginPath();
        ctx.arc(lx, ly, rLua, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = per.ceu[0];
        ctx.beginPath();
        ctx.arc(lx + rLua * 0.38, ly - rLua * 0.2, rLua * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sol e nuvens passando devagar (amanhecer, manhã, tarde, entardecer)
      if (per.sol && per.sol.visivel) {
        const sx = x + w * per.sol.xF;
        const sy = y + h * per.sol.yF;
        const sR = Math.max(5.5, Math.min(9.5, Math.min(w, h) * 0.12));
        const sGlow = ctx.createRadialGradient(sx, sy, 2, sx, sy, sR * 3.4);
        sGlow.addColorStop(0, per.sol.cor);
        sGlow.addColorStop(0.35, ehCrepusculo ? "rgba(255, 166, 98, 0.42)" : "rgba(255, 240, 178, 0.36)");
        sGlow.addColorStop(1, "rgba(255, 224, 150, 0)");
        ctx.fillStyle = sGlow;
        ctx.beginPath();
        ctx.arc(sx, sy, sR * 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = per.sol.cor;
        ctx.beginPath();
        ctx.arc(sx, sy, sR, 0, Math.PI * 2);
        ctx.fill();

        // 2 nuvens suaves atravessando devagar
        const corNuvem = ehCrepusculo ? "rgba(255, 206, 172, 0.55)" : est.id === "inverno" ? "rgba(222, 232, 238, 0.62)" : "rgba(255, 255, 255, 0.62)";
        ctx.fillStyle = corNuvem;
        for (let c = 0; c < 2; c++) {
          const vel = 4.2 + c * 2.1;
          const span = w + 38;
          const cx = x - 18 + ((this.tempo * vel + seedBase + c * 41) % span);
          const cy = y + h * (0.28 + c * 0.15);
          ctx.beginPath();
          ctx.ellipse(cx, cy, 11 + c * 3, 4.2, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 6, cy - 2, 7.5, 3.6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pinheiros / árvores com cores sazonais
      const arvores = [];
      for (let ax = x - 6; ax < x + w + 14; ax += 18) {
        arvores.push({ x: ax, h: 28 + (hashString(String(ax)) % 30) });
      }
      arvores.forEach((a, i) => {
        const corArv = est.arvores[i % est.arvores.length];
        ctx.fillStyle = corArv;
        ctx.beginPath();
        ctx.moveTo(a.x, y + h - a.h);
        ctx.lineTo(a.x - 13, y + h + 4);
        ctx.lineTo(a.x + 13, y + h + 4);
        ctx.closePath();
        ctx.fill();

        // Inverno: pontinhas com geada/neve nos pinheiros
        if (est.id === "inverno") {
          ctx.fillStyle = ehNoite ? "rgba(210, 228, 244, 0.72)" : "rgba(242, 248, 252, 0.85)";
          ctx.beginPath();
          ctx.moveTo(a.x, y + h - a.h);
          ctx.lineTo(a.x - 5.2, y + h - a.h + 11);
          ctx.lineTo(a.x + 5.2, y + h - a.h + 11);
          ctx.closePath();
          ctx.fill();
        }

        // Primavera: florzinhas de ipê rosa e amarelo nas copas
        if (est.id === "primavera") {
          const dots = [
            [0, 8, "#f7a8c9"],
            [-5, 16, "#ffe07d"],
            [5, 19, "#f7a8c9"]
          ];
          dots.forEach((d) => {
            ctx.fillStyle = d[2];
            ctx.beginPath();
            ctx.arc(a.x + d[0], y + h - a.h + d[1], 1.8, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      });

      // Escurece suavemente as árvores à noite / crepúsculo
      if (ehNoite) {
        ctx.fillStyle = "rgba(8, 16, 34, 0.42)";
        ctx.fillRect(x, y + h * 0.4, w, h * 0.6);
      } else if (ehCrepusculo) {
        ctx.fillStyle = "rgba(48, 24, 38, 0.2)";
        ctx.fillRect(x, y + h * 0.48, w, h * 0.52);
      }

      // Micro-detalhe animado da estação dentro da janela
      if (est.id === "verao" && (ehNoite || ehCrepusculo)) {
        // Vagalumes quentes flutuando entre as árvores
        for (let f = 0; f < 4; f++) {
          const fx = x + 10 + ((seedBase + f * 23) % Math.max(10, Math.floor(w - 20))) + Math.sin(this.tempo * 1.4 + f * 2.1) * 4;
          const fy = y + h * 0.56 + Math.cos(this.tempo * 1.8 + f * 1.4) * (h * 0.14);
          const alfa = 0.35 + 0.65 * Math.abs(Math.sin(this.tempo * 3.1 + f * 1.7));
          ctx.fillStyle = "rgba(255, 224, 118, " + alfa.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(fx, fy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (est.id === "outono") {
        // Folhas douradas/alaranjadas caindo
        for (let l = 0; l < 5; l++) {
          const lx = x + ((seedBase + l * 19 + this.tempo * (6 + l)) % w);
          const ly = y + ((this.tempo * (12 + l * 2.2) + l * 17) % h);
          ctx.fillStyle = l % 2 === 0 ? "#e88a3a" : "#f4be55";
          ctx.fillRect(lx, ly, 3, 2);
        }
      } else if (est.id === "inverno") {
        // Neblina suave + flocos discretos descendo
        ctx.fillStyle = "rgba(220, 236, 245, 0.18)";
        ctx.fillRect(x, y + h * 0.66, w, h * 0.34);
        for (let s = 0; s < 5; s++) {
          const sx2 = x + ((seedBase + s * 17 + Math.sin(this.tempo + s) * 8) % w);
          const sy2 = y + ((this.tempo * (9 + s * 1.5) + s * 14) % h);
          ctx.fillStyle = "rgba(245, 250, 255, 0.7)";
          ctx.beginPath();
          ctx.arc(sx2, sy2, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (est.id === "primavera") {
        // Pétalas rosas flutuando pela janela
        for (let pt = 0; pt < 5; pt++) {
          const px = x + ((seedBase + pt * 21 + this.tempo * (7 + pt * 0.8)) % w);
          const py = y + ((this.tempo * (8 + pt * 1.6) + pt * 13) % h);
          ctx.fillStyle = pt % 2 === 0 ? "#f9b8d4" : "#ffe69e";
          ctx.beginPath();
          ctx.ellipse(px, py, 2, 1.1, this.tempo + pt, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Persiana horizontal parcialmente aberta no topo
      ctx.fillStyle = ehNoite ? "rgba(196, 186, 174, 0.56)" : "rgba(232, 220, 200, 0.74)";
      for (let by = y + 3; by < y + Math.min(20, h * 0.28); by += 5) {
        ctx.fillRect(x, by, w, 2.2);
      }

      // Divisória central da janela
      ctx.fillStyle = "#dfd0b8";
      ctx.fillRect(x + w / 2 - 2, y, 4, h);
      ctx.restore();

      // Moldura interna creme
      arredondarRet(ctx, x, y, w, h, 3);
      ctx.strokeStyle = "#d9c8ae";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Feixe suave de luz da janela no piso conforme horário
      if (comFeixeLuz) {
        const sun = ctx.createLinearGradient(x, y + h, x + w * 0.4, y + h + 110);
        sun.addColorStop(0, per.feixe || "rgba(220, 238, 222, 0.14)");
        sun.addColorStop(1, "rgba(220, 238, 222, 0)");
        ctx.fillStyle = sun;
        ctx.beginPath();
        ctx.moveTo(x, y + h);
        ctx.lineTo(x + w, y + h);
        ctx.lineTo(x + w + 36, y + h + 100);
        ctx.lineTo(x - 14, y + h + 100);
        ctx.closePath();
        ctx.fill();
      }
    }

    _desenharPiscaPisca(ctx, x, y, w, seed) {
      const n = Math.max(4, Math.floor(w / 24));
      ctx.strokeStyle = "rgba(42, 30, 20, 0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let i = 1; i <= n; i++) {
        const px = x + (w / n) * i;
        const droop = Math.sin((i / n) * Math.PI) * 5;
        ctx.lineTo(px, y + droop);
      }
      ctx.stroke();

      for (let i = 1; i < n; i++) {
        const px = x + (w / n) * i;
        const py = y + Math.sin((i / n) * Math.PI) * 5 + 2;
        const pulse = 0.72 + Math.sin(this.tempo * 2.2 + i * 1.1 + seed) * 0.25;
        const g = ctx.createRadialGradient(px, py, 0.5, px, py, 11);
        g.addColorStop(0, "rgba(255, 232, 168, " + (0.65 * pulse).toFixed(2) + ")");
        g.addColorStop(1, "rgba(255, 190, 90, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff1c7";
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _desenharPlantaPendente(ctx, x, y, comp, seed) {
      const sway = Math.sin(this.tempo * 1.3 + seed) * 2.2;
      ctx.strokeStyle = "#315436";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + sway * 0.6, y + comp * 0.55, x + sway, y + comp);
      ctx.stroke();

      const folhas = Math.max(3, Math.floor(comp / 9));
      for (let i = 1; i <= folhas; i++) {
        const t = i / folhas;
        const fx = x + sway * t + (i % 2 === 0 ? -4 : 4);
        const fy = y + comp * t;
        ctx.fillStyle = i % 2 === 0 ? "#4e8554" : "#3a6b42";
        ctx.beginPath();
        ctx.ellipse(fx, fy, 4.2, 2.8, i % 2 === 0 ? -0.5 : 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _desenharPrateleiraFlutuante(ctx, x, y, w, comPisca, seed) {
      // Halo quente atrás da prateleira (como na foto!)
      if (comPisca) {
        const halo = ctx.createRadialGradient(x + w / 2, y + 6, 8, x + w / 2, y + 6, w * 0.6);
        halo.addColorStop(0, "rgba(255, 198, 108, 0.2)");
        halo.addColorStop(1, "rgba(255, 175, 70, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(x - 16, y - 28, w + 32, 62);
      }

      // Quadros / livrinhos / vasinhos em cima da prateleira
      arredondarRet(ctx, x + 10, y - 20, 18, 20, 2);
      ctx.fillStyle = "#efe3cd";
      ctx.fill();
      ctx.fillStyle = "#527358";
      ctx.fillRect(x + 13, y - 16, 12, 12);

      // Livros empilhados
      ctx.fillStyle = "#a35b43";
      ctx.fillRect(x + 36, y - 15, 6, 15);
      ctx.fillStyle = "#5d7d63";
      ctx.fillRect(x + 43, y - 18, 6, 18);
      ctx.fillStyle = "#d9a95c";
      ctx.fillRect(x + 50, y - 13, 5, 13);

      // Bonequinho colecionável fofo
      if (w >= 96) {
        ctx.fillStyle = "#e8c4a0";
        ctx.beginPath();
        ctx.arc(x + w / 2, y - 10, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#b85c43";
        ctx.fillRect(x + w / 2 - 3.5, y - 6, 7, 6);
      }

      // Vasinho terracota com jiboia pendente na ponta
      ctx.fillStyle = "#b56945";
      ctx.fillRect(x + w - 22, y - 12, 14, 12);
      ctx.fillStyle = "#487c4f";
      ctx.beginPath();
      ctx.arc(x + w - 15, y - 15, 7, 0, Math.PI * 2);
      ctx.fill();

      // Suportes metálicos pretos
      ctx.fillStyle = "#221e1a";
      ctx.fillRect(x + 14, y + 6, 4, 9);
      ctx.fillRect(x + w - 18, y + 6, 4, 9);

      // Tábua de nogueira
      arredondarRet(ctx, x, y, w, 7, 2);
      ctx.fillStyle = "#7a4d2c";
      ctx.fill();
      ctx.fillStyle = "#9c6841";
      ctx.fillRect(x + 2, y + 1, w - 4, 2);

      // Plantas pendentes e pisca-pisca
      this._desenharPlantaPendente(ctx, x + 8, y + 6, 26, seed);
      this._desenharPlantaPendente(ctx, x + w - 14, y + 6, 30, seed + 1.7);
      if (comPisca) this._desenharPiscaPisca(ctx, x + 4, y + 9, w - 8, seed);
    }

    _desenharPegboard(ctx, x, y, w, h) {
      arredondarRet(ctx, x, y, w, h, 4);
      ctx.fillStyle = "#dacbb4";
      ctx.fill();
      ctx.strokeStyle = "#9c8568";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "rgba(80, 62, 42, 0.25)";
      for (let gx = x + 7; gx < x + w - 4; gx += 8) {
        for (let gy = y + 7; gy < y + h - 4; gy += 8) {
          ctx.fillRect(gx, gy, 1.8, 1.8);
        }
      }
      // Mini relógio redondo e post-it
      ctx.fillStyle = "#f7f0e4";
      ctx.beginPath();
      ctx.arc(x + w - 13, y + 13, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5c4632";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#ffd97d";
      ctx.fillRect(x + 6, y + 18, 12, 12);
    }

    _desenharHexPlanters(ctx, x, y) {
      // Nichos hexagonais de madeira da referência inferior esquerda!
      const pos = [[0, 0], [28, 14], [0, 30]];
      pos.forEach((p, idx) => {
        const hx = x + p[0];
        const hy = y + p[1];
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI / 3) * i;
          const vx = hx + Math.cos(ang) * 12;
          const vy = hy + Math.sin(ang) * 12;
          if (i === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fillStyle = "#3a281d";
        ctx.fill();
        ctx.strokeStyle = "#8a5a36";
        ctx.lineWidth = 2;
        ctx.stroke();
        // Suculenta dentro
        ctx.fillStyle = idx % 2 === 0 ? "#5a8f60" : "#44734b";
        ctx.beginPath();
        ctx.arc(hx, hy + 1, 5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    _desenharMonstera(ctx, x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      if (scale && scale !== 1) ctx.scale(scale, scale);

      ctx.fillStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.ellipse(0, 12, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vaso de terracota
      ctx.fillStyle = "#b56945";
      ctx.beginPath();
      ctx.moveTo(-10, -2);
      ctx.lineTo(10, -2);
      ctx.lineTo(7, 12);
      ctx.lineTo(-7, 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#c97c56";
      ctx.fillRect(-11, -5, 22, 4);

      // Folhas de Costela-de-Adão (Monstera)
      const folhas = [
        { x: -10, y: -12, rx: 9, ry: 6, r: -0.45, c: "#3a6b43" },
        { x: 10, y: -11, rx: 8.5, ry: 6, r: 0.4, c: "#457d4d" },
        { x: -2, y: -19, rx: 10, ry: 7.5, r: -0.1, c: "#54915b" },
        { x: 7, y: -22, rx: 7, ry: 5, r: 0.35, c: "#3e7045" }
      ];
      folhas.forEach((f) => {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.r);
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, f.rx, f.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-f.rx * 0.6, 0);
        ctx.lineTo(f.rx * 0.6, 0);
        ctx.stroke();
        ctx.restore();
      });

      ctx.restore();
    }

    _desenharLuminariaMesa(ctx, x, y, raio) {
      const g = ctx.createRadialGradient(x, y, 2, x, y, raio);
      g.addColorStop(0, "rgba(255, 232, 168, 0.58)");
      g.addColorStop(0.45, "rgba(255, 178, 82, 0.2)");
      g.addColorStop(1, "rgba(255, 160, 60, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, raio, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fff4cf";
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    _desenharTapeteShag(ctx, x, y, w, h) {
      arredondarRet(ctx, x, y, w, h, 10);
      ctx.fillStyle = "rgba(218, 198, 170, 0.22)";
      ctx.fill();
      ctx.strokeStyle = "rgba(235, 218, 192, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    _desenhar() {
      const ctx = this.ctx;
      const wh = this._worldH();
      ctx.save();
      ctx.setTransform(this.scaleX * this.dpr, 0, 0, this.scaleY * this.dpr, 0, 0);

      // Fundo exterior dinâmico conforme o horário do dia e estação
      const per = this.periodoDia || { exterior: ["#0e1421", "#17202e", "#16110e"], estrelas: 0.6, ambiente: "rgba(14, 20, 38, 0.06)" };
      const sky = ctx.createLinearGradient(0, 0, 0, wh);
      sky.addColorStop(0, per.exterior[0]);
      sky.addColorStop(0.65, per.exterior[1]);
      sky.addColorStop(1, per.exterior[2]);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, WORLD_W, wh);

      // Estrelas discretas nas bordas do céu exterior (noite/crepúsculo)
      if (per.estrelas > 0) {
        const coordsEst = [
          [14, 48], [18, 128], [12, 220], [16, 310],
          [1184, 52], [1188, 140], [1182, 240], [1186, 330],
          [190, 4], [430, 5], [760, 4], [990, 6]
        ];
        coordsEst.forEach((st, idx) => {
          const tw = 0.4 + 0.6 * Math.sin(this.tempo * 2.1 + idx * 1.6);
          ctx.fillStyle = "rgba(255, 246, 218, " + (per.estrelas * tw * 0.72).toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(st[0], st[1], idx % 3 === 0 ? 1.5 : 1.0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (this.visao === "predio") {
        this._desenharVisaoPredio(ctx);
      } else if (this.visao === "terreo") {
        this._desenharVisaoTerreo(ctx);
      } else {
        this._desenharVisaoAndar(ctx, this.visao);
      }

      // Véu sutil de iluminação ambiente conforme horário local
      if (per.ambiente) {
        ctx.fillStyle = per.ambiente;
        ctx.fillRect(0, 0, WORLD_W, wh);
      }

      this._desenharDecorEvento(ctx);

      const itens = [];
      this.personagens.forEach((p) => {
        if (this._estaNaVisao(p.agente)) itens.push({ tipo: "agente", y: p.y, obj: p });
      });
      this.gatos.forEach((g) => {
        if (this._gatoNaVisao(g)) itens.push({ tipo: "gato", y: g.y, obj: g });
      });
      itens.sort((a, b) => a.y - b.y);

      const escalaChar = this.visao === "predio" ? 0.86 : 1.12;
      const escalaGato = this.visao === "predio" ? 0.86 : 1.08;
      for (let i = 0; i < itens.length; i++) {
        if (itens[i].tipo === "agente") {
          this._desenharPersonagem(ctx, itens[i].obj, escalaChar);
        } else {
          this._desenharGato(ctx, itens[i].obj, escalaGato);
        }
      }

      if (this.visao === "terreo") {
        this._desenharVapores(ctx);
      }
      this._desenharParticulas(ctx);
      this._desenharClimaEvento(ctx);

      ctx.restore();
    }

    // =========================================================================
    // 1. VISÃO DO PRÉDIO (4 ANDARES EM ESTILO CABANA/ESTÚDIO DE MADEIRA)
    // =========================================================================
    _desenharVisaoPredio(ctx) {
      // Pinheiros laterais coloridos conforme a estação do ano
      const est = this.estacao || { id: "verao", arvores: ["#265436", "#377548", "#4d9158"] };
      [[10, 680], [22, 620], [1182, 640], [1192, 700]].forEach((t, idx) => {
        ctx.fillStyle = est.arvores[idx % est.arvores.length];
        ctx.beginPath();
        ctx.moveTo(t[0], t[1] - 110);
        ctx.lineTo(t[0] - 26, 850);
        ctx.lineTo(t[0] + 26, 850);
        ctx.closePath();
        ctx.fill();
        if (est.id === "inverno") {
          ctx.fillStyle = "rgba(232, 242, 250, 0.7)";
          ctx.beginPath();
          ctx.moveTo(t[0], t[1] - 110);
          ctx.lineTo(t[0] - 9, t[1] - 72);
          ctx.lineTo(t[0] + 9, t[1] - 72);
          ctx.closePath();
          ctx.fill();
        } else if (est.id === "primavera") {
          ctx.fillStyle = "#f7a8c9";
          ctx.beginPath();
          ctx.arc(t[0] - 6, t[1] - 62, 2.5, 0, Math.PI * 2);
          ctx.arc(t[0] + 8, t[1] - 32, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Corpo estrutural do prédio (nogueira escura / bronze)
      arredondarRet(ctx, 32, 42, 1138, 794, 12);
      ctx.fillStyle = "#231a13";
      ctx.fill();
      ctx.strokeStyle = "#5c422c";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Cobertura de madeira + letreiro âmbar
      arredondarRet(ctx, 24, 10, 1152, 34, 9);
      ctx.fillStyle = "#2c2017";
      ctx.fill();
      ctx.strokeStyle = "#6e4f34";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Vasinhos decorativos no topo
      this._desenharPiscaPisca(ctx, 130, 14, 210, 0.3);
      this._desenharPiscaPisca(ctx, 860, 14, 210, 1.9);

      ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#ffca6a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🌿 HQ AGENTES IA  •  ESTÚDIO DE MADEIRA  •  4 ANDARES", 600, 27);

      // Elevador panorâmico em madeira & latão
      arredondarRet(ctx, 38, 46, 72, 788, 8);
      ctx.fillStyle = "#19130e";
      ctx.fill();
      ctx.strokeStyle = "#5e432c";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 216, 152, 0.2)";
      ctx.beginPath();
      ctx.moveTo(64, 52);
      ctx.lineTo(64, 828);
      ctx.moveTo(84, 52);
      ctx.lineTo(84, 828);
      ctx.stroke();

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = this.hoverAndar === "frutas" ? "#ffca6a" : "#b09a82";
      ctx.fillText("3º", 74, 66);
      ctx.fillStyle = this.hoverAndar === "viewz" ? "#76cf7e" : "#b09a82";
      ctx.fillText("2º", 74, 266);
      ctx.fillStyle = this.hoverAndar === "clipfy" ? "#6dc4ff" : "#b09a82";
      ctx.fillText("1º", 74, 466);
      ctx.fillStyle = this.hoverAndar === "terreo" ? "#e5a35c" : "#b09a82";
      ctx.fillText("T", 74, 666);

      // Cabine iluminada quente
      arredondarRet(ctx, 47, this.elevadorY, 54, 56, 7);
      ctx.fillStyle = "#2e2218";
      ctx.fill();
      ctx.strokeStyle = this.elevadorY > 600 ? "#e5a35c" : this.elevadorY > 410 ? "#6dc4ff" : this.elevadorY > 220 ? "#76cf7e" : "#ffca6a";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 224, 150, 0.28)";
      ctx.fillRect(54, this.elevadorY + 9, 40, 32);

      // 3º Andar — Frutas (parede creme-taupe quente + prateleiras + janelas floresta)
      this._desenharAndarFachada(
        ctx, CAIXA_ANDAR_FRUTAS, "frutas",
        "3º ANDAR • 🍌 ESTÚDIO FRUTAS", "Canal dark",
        "rgba(255, 202, 102, 1)", "#463729", "#5c3d24", "Entrar no 3º Andar →"
      );
      this._desenharJanelaFloresta(ctx, 134, 82, 58, 72, false);
      this._desenharPrateleiraFlutuante(ctx, 290, 104, 128, true, 0.5);
      this._desenharTVParede(ctx, { x: 432, y: 82, w: 92, h: 46 }, CANAIS_TV[this.tvCanalAndar.frutas], false, true);
      this._desenharPrateleiraFlutuante(ctx, 560, 104, 128, true, 1.4);
      this._desenharPrateleiraFlutuante(ctx, 818, 104, 120, true, 2.2);
      this._desenharJanelaFloresta(ctx, 1084, 82, 62, 72, false);
      this._desenharMonstera(ctx, 152, 206, 0.85);
      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos("frutas", "predio"), 0.78, false);
      this._desenharMonstera(ctx, 1144, 206, 0.82);

      // Laje de nogueira 1
      ctx.fillStyle = "#3a2719";
      ctx.fillRect(114, 234, 1054, 12);
      ctx.fillStyle = "#6e4d32";
      ctx.fillRect(114, 234, 1054, 2);

      // 2º Andar — Viewz (parede verde-sálvia da foto do meio + madeira nogueira!)
      this._desenharAndarFachada(
        ctx, CAIXA_ANDAR_VIEWZ, "viewz",
        "2º ANDAR • 🎬 CENTRAL VIEWZ", "Cortes diários",
        "rgba(118, 207, 126, 1)", "#324036", "#543822", "Entrar no 2º Andar →"
      );
      this._desenharJanelaFloresta(ctx, 132, 282, 58, 70, false);
      this._desenharHexPlanters(ctx, 294, 294);
      this._desenharPrateleiraFlutuante(ctx, 480, 304, 146, true, 3.1);
      this._desenharPrateleiraFlutuante(ctx, 730, 304, 130, true, 4.2);
      this._desenharTVParede(ctx, { x: 882, y: 282, w: 92, h: 46 }, CANAIS_TV[this.tvCanalAndar.viewz], false, true);
      this._desenharJanelaFloresta(ctx, 1086, 282, 60, 70, false);
      this._desenharMonstera(ctx, 150, 404, 0.85);
      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos("viewz", "predio"), 0.78, false);
      this._desenharMonstera(ctx, 1144, 404, 0.82);

      // Laje de nogueira 2
      ctx.fillStyle = "#3a2719";
      ctx.fillRect(114, 434, 1054, 12);
      ctx.fillStyle = "#6e4d32";
      ctx.fillRect(114, 434, 1054, 2);

      // 1º Andar — Clipfy (parede azul-ardósia + madeira nogueira + competição ativa!)
      this._desenharAndarFachada(
        ctx, CAIXA_ANDAR_CLIPFY, "clipfy",
        "1º ANDAR • 🏆 ARENA CLIPFY", "Fabio Porchat • Clipfy League • até 16/01/2027 • ranking fecha às 20h",
        "rgba(109, 196, 255, 1)", "#2c3747", "#543822", "Entrar no 1º Andar →"
      );
      this._desenharJanelaFloresta(ctx, 132, 482, 58, 70, false);
      this._desenharHexPlanters(ctx, 294, 494);
      this._desenharPrateleiraFlutuante(ctx, 480, 504, 146, true, 4.7);
      this._desenharPrateleiraFlutuante(ctx, 730, 504, 130, true, 5.4);
      this._desenharTVParede(ctx, { x: 882, y: 482, w: 92, h: 46 }, CANAIS_TV[this.tvCanalAndar.clipfy], false, true);
      this._desenharJanelaFloresta(ctx, 1086, 482, 60, 70, false);
      this._desenharMonstera(ctx, 150, 604, 0.85);
      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos("clipfy", "predio"), 0.78, false);
      this._desenharMonstera(ctx, 1144, 604, 0.82);

      // Laje de nogueira 3
      ctx.fillStyle = "#3a2719";
      ctx.fillRect(114, 634, 1054, 12);
      ctx.fillStyle = "#6e4d32";
      ctx.fillRect(114, 634, 1054, 2);

      // Térreo — Coffee Break Compartilhado (madeira quente + terracota + TV + som + café)
      const somEst = this._somEstado();
      const canalTV = CANAIS_TV[this.tvCanalIdx];
      const subTerreo = "Sala compartilhada  •  " + canalTV.icone + " " + canalTV.nome + (somEst.tocando && !somEst.mudo ? "  •  🎵 " + somEst.nome : "");
      this._desenharAndarFachada(
        ctx, CAIXA_ANDAR_TERREO, "terreo",
        "TÉRREO • ☕ COFFEE BREAK COMPARTILHADO", subTerreo,
        "rgba(232, 168, 98, 1)", "#3c2e24", "#5c3b24", "Entrar no Térreo →"
      );

      this._desenharJanelaFloresta(ctx, 520, 684, 160, 62, false);
      this._desenharPrateleiraFlutuante(ctx, 290, 702, 130, true, 5.1);
      this._desenharPrateleiraFlutuante(ctx, 770, 702, 130, true, 6.0);

      // Mini TV animada em moldura de madeira no Térreo
      this._desenharTVParede(ctx, { x: 132, y: 684, w: 92, h: 46 }, CANAIS_TV[this.tvCanalIdx], false, true);

      // Mini caixas de som de madeira pulsantes
      const beat = this.som ? this.som.getNivelBatida() : 0;
      [996, 1028].forEach((sx) => {
        arredondarRet(ctx, sx, 688, 22, 36, 3);
        ctx.fillStyle = "#2e2016";
        ctx.fill();
        ctx.strokeStyle = "#7a5132";
        ctx.stroke();
        ctx.fillStyle = somEst.tocando && !somEst.mudo ? "#ffca6a" : "#5e4a38";
        ctx.beginPath();
        ctx.arc(sx + 11, 709, 4.5 + beat * 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Mini balcão de café
      arredondarRet(ctx, 1076, 696, 72, 28, 5);
      ctx.fillStyle = "#6e4628";
      ctx.fill();
      ctx.fillStyle = "#b8b0a4";
      ctx.fillRect(1098, 684, 28, 18);

      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos("terreo", "predio"), 0.78, false);

      // Calçada / deque de madeira
      this._desenharPisoMadeira(ctx, 0, 834, WORLD_W, 26, "#2c1e14", "rgba(0,0,0,0.35)");

      // Mesas criador dos agentes que estão nos andares 3º, 2º e 1º
      this.personagens.forEach((p, id) => {
        if (!p.noTerreoPredio) {
          this._desenharMesaCriador(ctx, p, id, p.perfil.mesaPredio, false, true);
        }
      });
    }

    _desenharAndarFachada(ctx, c, tipo, titulo, subtitulo, corAcento, corParede, corPiso, textoCta) {
      const hover = this.hoverAndar === tipo;

      arredondarRet(ctx, c.x, c.y, c.w, c.h, 7);
      ctx.fillStyle = corParede;
      ctx.fill();

      ctx.save();
      ctx.clip();
      // Gradiente suave quente na parede
      const wg = ctx.createLinearGradient(c.x, c.y, c.x, c.y + c.h);
      wg.addColorStop(0, "rgba(255, 224, 178, 0.08)");
      wg.addColorStop(0.75, "rgba(0, 0, 0, 0)");
      wg.addColorStop(1, "rgba(0, 0, 0, 0.25)");
      ctx.fillStyle = wg;
      ctx.fillRect(c.x, c.y, c.w, c.h);

      // Piso de madeira nogueira na parte inferior do andar
      this._desenharPisoMadeira(ctx, c.x, c.y + c.h - 42, c.w, 42, corPiso, "rgba(0,0,0,0.22)");

      if (hover) {
        ctx.fillStyle = corAcento.replace("1)", "0.09)");
        ctx.fillRect(c.x, c.y, c.w, c.h);
      }
      ctx.restore();

      arredondarRet(ctx, c.x, c.y, c.w, c.h, 7);
      ctx.strokeStyle = hover ? corAcento : corAcento.replace("1)", "0.4)");
      ctx.lineWidth = hover ? 2.4 : 1.4;
      ctx.stroke();

      // Barra de cabeçalho do andar
      ctx.fillStyle = "rgba(22, 16, 12, 0.76)";
      ctx.fillRect(c.x + 2, c.y + 2, c.w - 4, 28);

      ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = corAcento;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(titulo, c.x + 14, c.y + 16);

      const tw = ctx.measureText(titulo).width;
      ctx.font = "600 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "rgba(246, 236, 222, 0.75)";
      ctx.fillText("• " + subtitulo, c.x + 24 + tw, c.y + 16);

      let resumoTxt = "";
      if (tipo === "terreo") {
        resumoTxt = this._contarCoffeeBreak() + " em pausa";
      } else {
        const stats = this._contarEstados(tipo);
        const partes = [];
        if (stats.bloqueado > 0) partes.push("🚨 " + stats.bloqueado);
        if (stats.esperando_aprovacao > 0) partes.push("⏳ " + stats.esperando_aprovacao);
        if (stats.trabalhando > 0) partes.push("⚡ " + stats.trabalhando);
        partes.push(stats.total + " agentes");
        resumoTxt = partes.join(" · ");
      }

      const btnW = 152;
      const btnX = c.x + c.w - btnW - 12;
      const btnY = c.y + 5;
      ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "rgba(246, 236, 222, 0.9)";
      ctx.textAlign = "right";
      ctx.fillText(resumoTxt, btnX - 12, c.y + 16);

      arredondarRet(ctx, btnX, btnY, btnW, 21, 999);
      ctx.fillStyle = hover ? corAcento : corAcento.replace("1)", "0.24)");
      ctx.fill();
      ctx.strokeStyle = corAcento.replace("1)", hover ? "1)" : "0.7)");
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hover ? "#1b140d" : "#f7eee0";
      ctx.textAlign = "center";
      ctx.fillText(textoCta, btnX + btnW / 2, c.y + 16);
    }

    // =========================================================================
    // 2. VISÃO DO TÉRREO (COFFEE BREAK EM MADEIRA NOGUEIRA, PLANTAS & LUZ ÂMBAR)
    // =========================================================================
    _desenharVisaoTerreo(ctx) {
      const somEst = this._somEstado();
      const beat = this.som ? this.som.getNivelBatida() : 0;
      const canal = CANAIS_TV[this.tvCanalIdx];

      arredondarRet(ctx, 24, 18, 1152, 58, 12);
      ctx.fillStyle = "#291e16";
      ctx.fill();
      ctx.strokeStyle = "rgba(232, 168, 98, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      this._desenharPortaElevador(ctx, "T ↑");

      ctx.font = "800 17px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#f2be7e";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("TÉRREO • ☕ COFFEE BREAK COMPARTILHADO", 102, 38);

      ctx.font = "600 11.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#c9b59d";
      ctx.fillText(
        "Frutas & Viewz juntos  •  Clique na TV, no Som, na Cafeteira ou no Arcade para interagir  •  " + this._contarCoffeeBreak() + " agente(s) aqui",
        102, 58
      );

      // Sala principal (parede quente + piso madeira nogueira)
      arredondarRet(ctx, 24, 84, 1152, 554, 16);
      ctx.fillStyle = "#3a2d22";
      ctx.fill();

      ctx.save();
      ctx.clip();
      this._desenharPisoMadeira(ctx, 24, 212, 1152, 426, "#4d3420", "rgba(0,0,0,0.24)");

      // Rodapé de madeira
      ctx.fillStyle = "#2b1d12";
      ctx.fillRect(24, 206, 1152, 8);

      // Luz quente âmbar ambiente
      const lGrad = ctx.createRadialGradient(600, 260, 40, 600, 320, 580);
      lGrad.addColorStop(0, "rgba(255, 198, 110, 0.16)");
      lGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lGrad;
      ctx.fillRect(24, 84, 1152, 554);

      // Tapete felpudo creme (shag rug da referência!)
      this._desenharTapeteShag(ctx, 108, 224, 984, 174);
      this._desenharTapeteShag(ctx, 128, 434, 700, 186);

      // Pisca-pisca cruzando a parede acima da sala
      this._desenharPiscaPisca(ctx, 44, 92, 390, 0.2);
      this._desenharPiscaPisca(ctx, 440, 92, 340, 1.5);
      this._desenharPiscaPisca(ctx, 795, 92, 360, 2.8);

      // Brilho da TV na parede
      if (canal.id !== "off") {
        const tvGlow = ctx.createRadialGradient(242, 156, 20, 242, 175, 220);
        const glowCor = canal.id === "lofi" ? "rgba(255, 188, 105, 0.24)" : canal.id === "banana" ? "rgba(255, 210, 63, 0.2)" : "rgba(118, 207, 126, 0.2)";
        tvGlow.addColorStop(0, glowCor);
        tvGlow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = tvGlow;
        ctx.fillRect(40, 84, 420, 320);
      }
      ctx.restore();

      arredondarRet(ctx, 24, 84, 1152, 554, 16);
      ctx.strokeStyle = "rgba(232, 168, 98, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Decoração extra inspirada na referência (sem janela no meio do chão!)
      this._desenharHexPlanters(ctx, 400, 122);
      this._desenharHexPlanters(ctx, 764, 122);
      this._desenharLuminariaMesa(ctx, 1126, 156, 46);

      // --- 4 PROPS INTERATIVOS ---
      this._desenharTVInterativa(ctx, canal);
      this._desenharSomInterativo(ctx, somEst, beat);
      this._desenharCafeInterativo(ctx);

      // --- MÓVEIS ACONCHEGANTES DO COFFEE BREAK (SOFÁS, POLTRONAS, MESAS & CADEIRAS) ---
      // 1. Mesa de centro de nogueira em frente à TV
      arredondarRet(ctx, 114, 240, 146, 32, 8);
      ctx.fillStyle = "#6e4628";
      ctx.fill();
      ctx.strokeStyle = "#91623d";
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.fillStyle = "#f2e4cf";
      ctx.fillRect(136, 249, 26, 14); // revistinha
      ctx.fillStyle = "#b56945";
      ctx.beginPath();
      ctx.arc(216, 256, 7, 0, Math.PI * 2); // mini vaso
      ctx.fill();
      ctx.fillStyle = "#4e8554";
      ctx.beginPath();
      ctx.arc(216, 254, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Sofá verde-musgo (Assento 0: 146, 326)
      this._desenharSofaAconchegante(ctx, 146, 326, 128, "#3b4d3f", "#4f6554", "#e0c292");

      // 3. Poltrona terracota + mesinha lateral (Assento 1: 344, 356)
      this._desenharPoltrona(ctx, 344, 356, "#9e533c", "#b8684f");
      this._desenharMesaApoio(ctx, 402, 356);

      // 4. Poltrona verde-sálvia ouvindo o Som / Lo-Fi (Assento 2: 538, 326)
      this._desenharPoltrona(ctx, 538, 326, "#4b6352", "#617e69");

      // 5. Mesinha redonda do café + cadeira (Assento 3: 738, 356)
      this._desenharMesaRedonda(ctx, 738, 306, 26, true);
      this._desenharCadeiraMadeira(ctx, 738, 356);

      // 6. Mesa de nogueira perto do Bar de Café + cadeira (Assento 4: 990, 326)
      this._desenharMesaRedonda(ctx, 990, 276, 30, false);
      this._desenharCadeiraMadeira(ctx, 990, 326);

      // 7. Cantinho de leitura inferior esquerdo: luminária de pé + sofá nogueira/caramelo (Assento 5: 215, 562)
      this._desenharLuminariaMesa(ctx, 88, 520, 48);
      ctx.fillStyle = "#5c422c";
      ctx.fillRect(86, 524, 4, 34);
      this._desenharMesaApoio(ctx, 215, 496);
      this._desenharSofaAconchegante(ctx, 215, 562, 146, "#6b5039", "#85664c", "#76cf7e");

      // 8. Mesa comunitária com cesta de frutas + cadeira (Assento 6: 485, 594)
      arredondarRet(ctx, 422, 520, 126, 40, 12);
      ctx.fillStyle = "#6e4628";
      ctx.fill();
      ctx.strokeStyle = "#91623d";
      ctx.stroke();
      ctx.fillStyle = "#ffca57";
      ctx.beginPath();
      ctx.arc(469, 540, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e06d53";
      ctx.beginPath();
      ctx.arc(487, 540, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#66bf7a";
      ctx.beginPath();
      ctx.arc(503, 539, 6, 0, Math.PI * 2);
      ctx.fill();
      this._desenharCadeiraMadeira(ctx, 485, 594);

      // 9. Poltrona mostarda/âmbar + mesinha de café (Assento 7: 755, 562)
      this._desenharPoltrona(ctx, 755, 562, "#a8772e", "#c48f3d");
      this._desenharMesaApoio(ctx, 814, 562);

      // 10. Dark Arcade + banqueta de madeira (Assento 8: 1018, 604)
      this._desenharArcadeInterativo(ctx);
      this._desenharBanqueta(ctx, 1018, 604);

      // Plantas Monstera nos cantos + cantinho do Cappuccino
      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos("terreo"), 1.0, this.hoverProp === "cantinho_gato");
      this._desenharMonstera(ctx, 56, 178, 0.95);
      this._desenharMonstera(ctx, 58, 598, 1.0);
      this._desenharMonstera(ctx, 1142, 598, 1.0);

      if (this._contarCoffeeBreak() === 0) {
        arredondarRet(ctx, 320, 465, 560, 56, 14);
        ctx.fillStyle = "rgba(28, 20, 14, 0.88)";
        ctx.fill();
        ctx.strokeStyle = "rgba(232, 168, 98, 0.5)";
        ctx.stroke();
        ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = "#f5d7b0";
        ctx.textAlign = "center";
        ctx.fillText("Todos os agentes estão trabalhando lá em cima! Curta a TV, o Som ou passe um café.", 600, 493);
      }
    }

    _desenharSofaAconchegante(ctx, cx, cy, largura, corBase, corBorda, corAlmofada) {
      const x = cx - largura / 2;
      const y = cy - 18;
      // Sombra no chão
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      arredondarRet(ctx, x - 4, y + 6, largura + 8, 30, 10);
      ctx.fill();
      // Base de madeira/pés
      ctx.fillStyle = "#4d321d";
      ctx.fillRect(x + 6, y + 26, 8, 8);
      ctx.fillRect(x + largura - 14, y + 26, 8, 8);
      // Encosto alto fofo
      arredondarRet(ctx, x, y - 8, largura, 22, 9);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.strokeStyle = corBorda;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Assento almofadado
      arredondarRet(ctx, x + 8, y + 6, largura - 16, 20, 7);
      ctx.fillStyle = corBorda;
      ctx.fill();
      // Braços laterais
      arredondarRet(ctx, x - 4, y + 2, 16, 24, 6);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.stroke();
      arredondarRet(ctx, x + largura - 12, y + 2, 16, 24, 6);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.stroke();
      // Almofadinha decorativa de canto
      arredondarRet(ctx, x + 16, y - 2, 16, 14, 4);
      ctx.fillStyle = corAlmofada;
      ctx.fill();
    }

    _desenharPoltrona(ctx, cx, cy, corBase, corClaro) {
      const x = cx - 28;
      const y = cy - 18;
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      arredondarRet(ctx, x - 2, y + 6, 60, 28, 10);
      ctx.fill();
      // Pés em nogueira
      ctx.fillStyle = "#4d321d";
      ctx.fillRect(x + 6, y + 26, 6, 7);
      ctx.fillRect(x + 44, y + 26, 6, 7);
      // Encosto arredondado
      arredondarRet(ctx, x, y - 8, 56, 22, 10);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.strokeStyle = corClaro;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Assento
      arredondarRet(ctx, x + 7, y + 6, 42, 19, 7);
      ctx.fillStyle = corClaro;
      ctx.fill();
      // Braços
      arredondarRet(ctx, x - 3, y + 2, 12, 23, 5);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.stroke();
      arredondarRet(ctx, x + 47, y + 2, 12, 23, 5);
      ctx.fillStyle = corBase;
      ctx.fill();
      ctx.stroke();
    }

    _desenharCadeiraMadeira(ctx, cx, cy) {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 18, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      // Encosto de madeira nogueira
      arredondarRet(ctx, cx - 16, cy - 22, 32, 15, 6);
      ctx.fillStyle = "#5c3b24";
      ctx.fill();
      ctx.strokeStyle = "#8a5a36";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Assento com almofada creme
      arredondarRet(ctx, cx - 17, cy - 6, 34, 15, 6);
      ctx.fillStyle = "#7a4d2c";
      ctx.fill();
      arredondarRet(ctx, cx - 13, cy - 4, 26, 10, 4);
      ctx.fillStyle = "#cbb79d";
      ctx.fill();
    }

    _desenharBanqueta(ctx, cx, cy) {
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 9, 15, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3a2517";
      ctx.fillRect(cx - 10, cy + 1, 4, 9);
      ctx.fillRect(cx + 6, cy + 1, 4, 9);
      ctx.fillStyle = "#9e533c";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 1, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#c4745a";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    _desenharMesaRedonda(ctx, cx, cy, raio, comCaneca) {
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, raio + 2, raio * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7a4d2c";
      ctx.beginPath();
      ctx.ellipse(cx, cy, raio, raio * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#a16c44";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (comCaneca) {
        ctx.fillStyle = "#f2e4cf";
        ctx.fillRect(cx - 9, cy - 5, 7, 7);
        ctx.fillStyle = "#6f4e37";
        ctx.fillRect(cx - 8, cy - 4, 5, 2);
      } else {
        ctx.fillStyle = "#e06d53";
        ctx.beginPath();
        ctx.arc(cx + 6, cy - 1, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _desenharMesaApoio(ctx, cx, cy) {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#6e4628";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#91623d";
      ctx.stroke();
      ctx.fillStyle = "#f2e4cf";
      ctx.fillRect(cx - 3, cy - 5, 6, 5);
    }

    _desenharTelaTV(ctx, tx, ty, tw, th, canal, compacto) {
      ctx.save();
      arredondarRet(ctx, tx, ty, tw, th, compacto ? 4 : 7);
      ctx.fillStyle = "#120e0b";
      ctx.fill();
      ctx.clip();

      if (canal.id === "off") {
        ctx.fillStyle = "#17120e";
        ctx.fillRect(tx, ty, tw, th);
        if (!compacto) {
          ctx.fillStyle = "rgba(245,232,212,0.28)";
          ctx.font = "700 " + (tw < 200 ? "9" : "11") + "px 'Segoe UI', system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(tw < 200 ? "DESLIGADA" : "TV DESLIGADA • CLIQUE PARA LIGAR", tx + tw / 2, ty + th / 2);
        }
      } else if (canal.id === "lofi") {
        // Floresta de pinheiros chuvosa + lua/luminária quente
        const grad = ctx.createLinearGradient(tx, ty, tx, ty + th);
        grad.addColorStop(0, "#23322f");
        grad.addColorStop(0.55, "#425951");
        grad.addColorStop(1, "#2a2018");
        ctx.fillStyle = grad;
        ctx.fillRect(tx, ty, tw, th);

        const nPinheiros = compacto ? 5 : 7;
        ctx.fillStyle = "#182620";
        for (let i = 0; i < nPinheiros; i++) {
          const bx = tx + (tw / nPinheiros) * (i + 0.5);
          const bh = th * (0.38 + (i % 3) * 0.14);
          const bw = (tw / nPinheiros) * 0.56;
          ctx.beginPath();
          ctx.moveTo(bx, ty + th - bh);
          ctx.lineTo(bx - bw, ty + th);
          ctx.lineTo(bx + bw, ty + th);
          ctx.closePath();
          ctx.fill();
        }

        const lx = tx + tw * 0.78;
        const ly = ty + th * 0.36;
        const lRaio = Math.max(12, th * 0.46);
        const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, lRaio);
        lg.addColorStop(0, "rgba(255, 224, 150, 0.92)");
        lg.addColorStop(1, "rgba(255, 170, 80, 0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, lRaio, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff1c2";
        ctx.beginPath();
        ctx.arc(lx, ly, Math.max(4, th * 0.14), 0, Math.PI * 2);
        ctx.fill();

        const nGotas = compacto ? 7 : 14;
        ctx.strokeStyle = "rgba(220, 236, 228, 0.38)";
        ctx.lineWidth = 1;
        for (let i = 0; i < nGotas; i++) {
          const rx = tx + ((i * 23 + this.tempo * 32) % tw);
          const ry = ty + ((i * 19 + this.tempo * 82) % th);
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3.5, ry + Math.max(5, th * 0.12));
          ctx.stroke();
        }

        if (!compacto) {
          ctx.font = "800 " + (tw < 200 ? "7.5" : "9.5") + "px 'Segoe UI', system-ui, sans-serif";
          ctx.fillStyle = "#ffe2a3";
          ctx.textAlign = "left";
          ctx.fillText(tw < 200 ? "LO-FI CHILL" : "LO-FI • FLORESTA CHUVOSA", tx + 8, ty + 13);
        }
      } else if (canal.id === "banana") {
        ctx.fillStyle = "#3b2c1e";
        ctx.fillRect(tx, ty, tw, th);
        const bounce = Math.abs(Math.sin(this.tempo * 3.5)) * (compacto ? 3 : 6);
        const emSize = compacto ? 14 : tw < 200 ? 18 : 28;
        ctx.font = emSize + "px 'Segoe UI Emoji', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("🍌", tx + tw * 0.34, ty + th * 0.62 - bounce);
        ctx.fillText("🍊", tx + tw * 0.66, ty + th * 0.62 - Math.abs(Math.cos(this.tempo * 3.5)) * (compacto ? 3 : 6));
        if (!compacto) {
          ctx.font = "800 " + (tw < 200 ? "8" : "10") + "px 'Segoe UI', system-ui, sans-serif";
          ctx.fillStyle = "#ffca57";
          ctx.fillText("CAIO BANANA", tx + tw / 2, ty + th - 9);
        }
      } else if (canal.id === "viewz") {
        ctx.fillStyle = "#222e26";
        ctx.fillRect(tx, ty, tw, th);
        const cw = (tw * 0.56) / 3;
        const ch = th * 0.7;
        for (let i = 0; i < 3; i++) {
          const cx = tx + tw * 0.14 + i * (cw + tw * 0.08);
          arredondarRet(ctx, cx, ty + th * 0.14, cw, ch, 3);
          ctx.fillStyle = i === 1 ? "#2f4a36" : "#2f3d33";
          ctx.fill();
          ctx.strokeStyle = i === 1 ? "#76cf7e" : "#ffca57";
          ctx.stroke();
        }
        if (!compacto) {
          const hy = ty + th * 0.72 - ((this.tempo * 26) % (th * 0.5));
          ctx.font = "11px 'Segoe UI Emoji', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("❤️", tx + tw / 2, hy);
        }
      } else {
        ctx.fillStyle = "#201a15";
        ctx.fillRect(tx, ty, tw, th);
        const s = this._contarEstados(null);
        const barras = [
          { rot: "TRAB", val: s.trabalhando, cor: "#66d98c" },
          { rot: "APRV", val: s.esperando_aprovacao, cor: "#ffca57" },
          { rot: "CONC", val: s.concluido, cor: "#7abaff" },
          { rot: "PAR", val: s.parado, cor: "#c4b099" },
          { rot: "BLQ", val: s.bloqueado, cor: "#ff7266" }
        ];
        const gap = (tw - 16) / 5;
        barras.forEach((b, i) => {
          const bx = tx + 8 + i * gap;
          const bw = Math.max(6, gap * 0.68);
          const maxBh = th * (compacto ? 0.72 : 0.58);
          const bh = Math.max(4, (b.val / Math.max(1, s.total)) * maxBh);
          ctx.fillStyle = b.cor;
          ctx.fillRect(bx, ty + th * (compacto ? 0.86 : 0.72) - bh, bw, bh);
          if (!compacto && tw >= 200) {
            ctx.font = "700 8.5px 'Segoe UI', system-ui, sans-serif";
            ctx.fillStyle = "#f2e5d2";
            ctx.textAlign = "center";
            ctx.fillText(b.rot + " " + b.val, bx + bw / 2, ty + th - 8);
          }
        });
      }
      ctx.restore();
    }

    _desenharTVParede(ctx, caixa, canal, hover, compacto) {
      if (canal.id !== "off") {
        const cx = caixa.x + caixa.w / 2;
        const cy = caixa.y + caixa.h / 2;
        const r = Math.max(caixa.w, caixa.h) * (compacto ? 0.75 : 0.9);
        const halo = ctx.createRadialGradient(cx, cy, 6, cx, cy, r);
        const glowCor = canal.id === "lofi"
          ? "rgba(255, 198, 118, 0.22)"
          : canal.id === "banana"
            ? "rgba(255, 210, 63, 0.18)"
            : "rgba(118, 207, 126, 0.18)";
        halo.addColorStop(0, glowCor);
        halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      arredondarRet(ctx, caixa.x, caixa.y, caixa.w, caixa.h, compacto ? 6 : 10);
      ctx.fillStyle = "#2b1d14";
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : "rgba(218, 168, 108, 0.52)";
      ctx.lineWidth = hover ? 2.2 : 1.4;
      ctx.stroke();

      const pad = compacto ? 4 : 8;
      const rodape = compacto ? 4 : 20;
      this._desenharTelaTV(ctx, caixa.x + pad, caixa.y + pad, caixa.w - pad * 2, caixa.h - pad - rodape, canal, compacto);

      if (!compacto) {
        ctx.font = "800 9.5px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = hover ? "#ffca57" : "#ebd8be";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("📺 " + canal.icone + " " + canal.nome, caixa.x + caixa.w / 2, caixa.y + caixa.h - 10);
      }
    }

    _desenharTVInterativa(ctx, canal) {
      const hover = this.hoverProp === "tv";
      arredondarRet(ctx, PROP_TV.x, PROP_TV.y, PROP_TV.w, PROP_TV.h, 12);
      ctx.fillStyle = "#2b1d14";
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : "rgba(218, 168, 108, 0.5)";
      ctx.lineWidth = hover ? 2.4 : 1.6;
      ctx.stroke();

      this._desenharTelaTV(ctx, PROP_TV.x + 14, PROP_TV.y + 12, PROP_TV.w - 28, 72, canal, false);

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hover ? "#ffca57" : "#ebd8be";
      ctx.textAlign = "center";
      ctx.fillText("📺 " + canal.icone + " " + canal.nome + (hover ? "  •  Clique p/ trocar canal" : ""), PROP_TV.x + PROP_TV.w / 2, PROP_TV.y + 98);
    }

    _desenharSomInterativo(ctx, somEst, beat) {
      const hover = this.hoverProp === "som";
      const ativo = somEst.tocando && !somEst.mudo;

      // Estante de som estilo madeira escura + monitores de estúdio (como na referência!)
      arredondarRet(ctx, PROP_SOM.x, PROP_SOM.y, PROP_SOM.w, PROP_SOM.h, 12);
      ctx.fillStyle = "#261b14";
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : ativo ? "rgba(255, 202, 102, 0.8)" : "rgba(182, 134, 88, 0.4)";
      ctx.lineWidth = hover ? 2.4 : 1.6;
      ctx.stroke();

      // Monitores de referência em madeira/preto fosco
      [PROP_SOM.x + 18, PROP_SOM.x + PROP_SOM.w - 64].forEach((sx) => {
        arredondarRet(ctx, sx, PROP_SOM.y + 14, 46, 72, 6);
        ctx.fillStyle = "#1b1714";
        ctx.fill();
        ctx.strokeStyle = "#7a5233";
        ctx.stroke();
        ctx.fillStyle = "#0e0c0a";
        ctx.beginPath();
        ctx.arc(sx + 23, PROP_SOM.y + 30, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0e0c0a";
        ctx.beginPath();
        ctx.arc(sx + 23, PROP_SOM.y + 60, 14 + beat * 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ativo ? "#ffca6a" : "#5c4a38";
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Amplificador / equalizador vintage âmbar (estilo Marshall da referência!)
      const ex = PROP_SOM.x + 80;
      const ey = PROP_SOM.y + 18;
      arredondarRet(ctx, ex, ey, 144, 62, 7);
      ctx.fillStyle = "#14100d";
      ctx.fill();
      ctx.strokeStyle = "#8a623a";
      ctx.stroke();

      for (let i = 0; i < 10; i++) {
        const amp = ativo ? 10 + Math.abs(Math.sin(this.tempo * 6 + i * 0.9)) * 28 + beat * 12 : 5;
        ctx.fillStyle = i % 2 === 0 ? "#ffca6a" : "#76cf7e";
        ctx.fillRect(ex + 12 + i * 12.2, ey + 52 - Math.min(44, amp), 8, Math.min(44, amp));
      }

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hover ? "#ffca57" : ativo ? "#ffe3a8" : "#d0bfa8";
      ctx.textAlign = "center";
      ctx.fillText(
        ativo
          ? somEst.icone + " " + somEst.nome + (hover ? " • Clique p/ trocar" : "")
          : (somEst.tocando && somEst.mudo ? "🔇 Silenciado" : "🔇 Som desligado • Clique p/ Lo-Fi"),
        PROP_SOM.x + PROP_SOM.w / 2, PROP_SOM.y + 98
      );
    }

    _desenharCafeInterativo(ctx) {
      const hover = this.hoverProp === "cafe";
      const passando = this.cafePreparando > 0;

      arredondarRet(ctx, PROP_CAFE.x, PROP_CAFE.y, PROP_CAFE.w, PROP_CAFE.h, 12);
      ctx.fillStyle = "#2b1d14";
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : passando ? "#76cf7e" : "rgba(218, 168, 108, 0.45)";
      ctx.lineWidth = hover ? 2.4 : 1.6;
      ctx.stroke();

      // Balcão nogueira
      arredondarRet(ctx, PROP_CAFE.x + 18, PROP_CAFE.y + 52, PROP_CAFE.w - 36, 30, 6);
      ctx.fillStyle = "#7a4d2c";
      ctx.fill();
      ctx.strokeStyle = "#9c6841";
      ctx.stroke();

      // Máquina espresso escovada
      arredondarRet(ctx, PROP_CAFE.x + 116, PROP_CAFE.y + 18, 80, 50, 7);
      ctx.fillStyle = "#9c9489";
      ctx.fill();
      ctx.strokeStyle = "#c9c0b2";
      ctx.stroke();
      ctx.fillStyle = "#2e251e";
      ctx.fillRect(PROP_CAFE.x + 128, PROP_CAFE.y + 38, 56, 22);
      ctx.fillStyle = passando ? "#ffca57" : "#76cf7e";
      ctx.beginPath();
      ctx.arc(PROP_CAFE.x + 132, PROP_CAFE.y + 28, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = passando ? "#e5894f" : "#ffca6a";
      ctx.beginPath();
      ctx.arc(PROP_CAFE.x + 148, PROP_CAFE.y + 28, 4, 0, Math.PI * 2);
      ctx.fill();

      [PROP_CAFE.x + 48, PROP_CAFE.x + 76, PROP_CAFE.x + 228, PROP_CAFE.x + 256].forEach((cx) => {
        ctx.fillStyle = "#f2e4cf";
        ctx.fillRect(cx, PROP_CAFE.y + 44, 14, 12);
        ctx.fillStyle = "#5c3b24";
        ctx.fillRect(cx + 2, PROP_CAFE.y + 46, 10, 4);
      });

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hover ? "#ffca57" : passando ? "#8ee69c" : "#ebd6bc";
      ctx.textAlign = "center";
      ctx.fillText(
        passando ? "☕ PASSANDO CAFÉ FRESQUINHO..." : "☕ BAR DE CAFÉ" + (hover ? " • Clique p/ passar café" : ""),
        PROP_CAFE.x + PROP_CAFE.w / 2, PROP_CAFE.y + 98
      );
    }

    _desenharArcadeInterativo(ctx) {
      const hover = this.hoverProp === "arcade";
      arredondarRet(ctx, PROP_ARCADE.x, PROP_ARCADE.y, PROP_ARCADE.w, PROP_ARCADE.h, 12);
      ctx.fillStyle = "#2b1d14";
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : this.arcadeLigado ? "rgba(255, 202, 102, 0.65)" : "rgba(182, 150, 120, 0.35)";
      ctx.lineWidth = hover ? 2.4 : 1.6;
      ctx.stroke();

      const ax = PROP_ARCADE.x + 20;
      const ay = PROP_ARCADE.y + 14;
      arredondarRet(ctx, ax, ay, 118, 52, 6);
      ctx.fillStyle = "#16110d";
      ctx.fill();
      ctx.strokeStyle = this.arcadeLigado ? "#e5894f" : "#4a3b2e";
      ctx.stroke();

      if (this.arcadeLigado) {
        const px = ax + 59 + Math.sin(this.tempo * 3.1) * 42;
        const py = ay + 26 + Math.cos(this.tempo * 4.3) * 14;
        ctx.fillStyle = "#76cf7e";
        ctx.fillRect(ax + 8, Math.max(ay + 6, Math.min(ay + 34, py - 7)), 5, 16);
        ctx.fillStyle = "#ffca57";
        ctx.fillRect(ax + 105, Math.max(ay + 6, Math.min(ay + 34, py - 7)), 5, 16);
        ctx.fillStyle = "#f2e5d2";
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(245,232,212,0.28)";
        ctx.font = "700 10px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("STANDBY", ax + 59, ay + 30);
      }

      ctx.fillStyle = "#d96e5d";
      ctx.beginPath();
      ctx.arc(PROP_ARCADE.x + 170, PROP_ARCADE.y + 42, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffca57";
      ctx.beginPath();
      ctx.arc(PROP_ARCADE.x + 194, PROP_ARCADE.y + 36, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#76cf7e";
      ctx.beginPath();
      ctx.arc(PROP_ARCADE.x + 212, PROP_ARCADE.y + 46, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hover ? "#ffca57" : "#f2d6a8";
      ctx.textAlign = "center";
      ctx.fillText("🕹️ DARK ARCADE • " + (this.arcadeLigado ? "LIGADO" : "PAUSADO"), PROP_ARCADE.x + PROP_ARCADE.w / 2, PROP_ARCADE.y + 82);
    }

    // =========================================================================
    // 3. VISÃO DO ANDAR COMPLETO (2º ANDAR CREME/NOGUEIRA • 1º ANDAR SÁLVIA/NOGUEIRA)
    // =========================================================================
    _desenharPortaElevador(ctx, rotulo) {
      const hoverElev = this.hoverAndar === "elevador";
      arredondarRet(ctx, 32, 24, 52, 46, 7);
      ctx.fillStyle = hoverElev ? "#4a3626" : "#302319";
      ctx.fill();
      ctx.strokeStyle = hoverElev ? "#ffca57" : "#6e5137";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,230,190,0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(58, 28);
      ctx.lineTo(58, 66);
      ctx.stroke();
      ctx.font = "800 9.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hoverElev ? "#ffca57" : "#d9c6ad";
      ctx.textAlign = "center";
      ctx.fillText(rotulo, 58, 47);
    }

    _desenharVisaoAndar(ctx, time) {
      const ehViewz = time === "viewz";
      const ehClipfy = time === "clipfy";
      const corAcento = ehClipfy ? "rgba(109, 196, 255, 1)" : ehViewz ? "rgba(118, 207, 126, 1)" : "rgba(255, 202, 102, 1)";
      const corBorda = ehClipfy ? "rgba(109, 196, 255, 0.4)" : ehViewz ? "rgba(118, 207, 126, 0.38)" : "rgba(255, 202, 102, 0.38)";
      const stats = this._contarEstados(time);

      arredondarRet(ctx, 24, 18, 1152, 58, 12);
      ctx.fillStyle = ehClipfy ? "#1e2733" : ehViewz ? "#243027" : "#2b2119";
      ctx.fill();
      ctx.strokeStyle = corBorda;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      this._desenharPortaElevador(ctx, ehClipfy ? "1º ↕" : ehViewz ? "2º ↕" : "3º ↓");

      ctx.font = "800 17px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = corAcento;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(
        ehClipfy
          ? "1º ANDAR • 🏆 ARENA CLIPFY — COMPETIÇÕES"
          : ehViewz
            ? "2º ANDAR • 🎬 CENTRAL VIEWZ — CORTES"
            : "3º ANDAR • 🍌 ESTÚDIO FRUTAS — CANAL DARK",
        102, 38
      );

      ctx.font = "600 11.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#cfc0ac";
      const sub = ehClipfy
        ? "🏆 Fabio Porchat • Clipfy League • até 16 de janeiro de 2027 • ranking diário fecha às 20h   •   "
        : ehViewz
          ? "Fluxo: Mineração → Cortes → Postagem → Registro → Placar   •   "
          : "Fluxo: Roteiro → Flow → Edição → Análise & Kit   •   ";
      ctx.fillText(sub + stats.trabalhando + " trabalhando  |  " + stats.esperando_aprovacao + " aprovação  |  " + stats.concluido + " concluído(s)", 102, 58);

      // Área de produção principal com parede da referência + piso de madeira nogueira
      arredondarRet(ctx, 24, 84, 1152, 288, 14);
      ctx.fillStyle = ehClipfy ? "#2c3849" : ehViewz ? "#334237" : "#4a3a2b";
      ctx.fill();

      ctx.save();
      ctx.clip();
      this._desenharPisoMadeira(ctx, 24, 198, 1152, 174, (ehViewz || ehClipfy) ? "#47311f" : "#563a24", "rgba(0,0,0,0.2)");
      ctx.fillStyle = "#2b1d12";
      ctx.fillRect(24, 192, 1152, 8);
      ctx.restore();

      arredondarRet(ctx, 24, 84, 1152, 288, 14);
      ctx.strokeStyle = corBorda;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = corAcento;
      ctx.textAlign = "right";
      ctx.fillText(
        ehClipfy ? "COMPETIÇÃO ATIVA • RANKING FECHA ÀS 20H" : ehViewz ? "OPERAÇÕES & CORTES DIÁRIOS" : "LINHA DE PRODUÇÃO DO EPISÓDIO",
        1156, 98
      );

      if (!ehViewz && !ehClipfy) {
        // Estúdio Frutas (parede creme-quente da foto principal + TV Lo-Fi Chill!)
        this._desenharJanelaFloresta(ctx, 42, 104, 52, 86, true);
        this._desenharPrateleiraFlutuante(ctx, 106, 134, 138, true, 0.4);
        this._desenharPegboard(ctx, 260, 118, 42, 46);
        this._desenharPrateleiraFlutuante(ctx, 376, 134, 132, true, 1.2);
        this._desenharTVParede(ctx, PROP_TV_FRUTAS, CANAIS_TV[this.tvCanalAndar.frutas], this.hoverProp === "tv_andar", false);
        this._desenharPrateleiraFlutuante(ctx, 696, 134, 126, true, 2.3);
        this._desenharPegboard(ctx, 836, 118, 42, 46);
        this._desenharPrateleiraFlutuante(ctx, 956, 134, 138, true, 3.1);
        this._desenharJanelaFloresta(ctx, 1104, 104, 58, 86, true);

        ctx.fillStyle = "rgba(255, 210, 120, 0.5)";
        ctx.font = "800 20px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("→", 318, 250);
        ctx.fillText("→", 602, 250);
        ctx.fillText("→", 886, 250);
      } else if (ehClipfy) {
        // Arena Clipfy (parede azul-ardósia + TV Lo-Fi Chill + placa da competição ativa!)
        this._desenharJanelaFloresta(ctx, 56, 104, 72, 86, true);
        this._desenharPrateleiraFlutuante(ctx, 146, 126, 116, true, 4.4);
        this._desenharHexPlanters(ctx, 344, 120);
        this._desenharPegboard(ctx, 446, 112, 44, 48);
        this._desenharPrateleiraFlutuante(ctx, 530, 126, 142, true, 5.5);
        this._desenharTVParede(ctx, PROP_TV_CLIPFY, CANAIS_TV[this.tvCanalAndar.clipfy], this.hoverProp === "tv_andar", false);
        this._desenharPrateleiraFlutuante(ctx, 932, 126, 138, true, 6.4);
        this._desenharJanelaFloresta(ctx, 1094, 104, 68, 86, true);

        // Placa da competição ativa no centro do andar Clipfy
        arredondarRet(ctx, 466, 222, 274, 44, 8);
        ctx.fillStyle = "#182230";
        ctx.fill();
        ctx.strokeStyle = "rgba(109, 196, 255, 0.65)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = "#ffca57";
        ctx.textAlign = "center";
        ctx.fillText("🏆 FABIO PORCHAT • CLIPFY LEAGUE", 603, 237);
        ctx.font = "600 9.2px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = "#cfe4fa";
        ctx.fillText("Até 16 de janeiro de 2027 • Ranking fecha às 20h", 603, 253);
      } else {
        // Central Viewz (parede verde-sálvia + nichos hexagonais + TV Lo-Fi Chill!)
        this._desenharJanelaFloresta(ctx, 56, 104, 72, 86, true);
        this._desenharPrateleiraFlutuante(ctx, 146, 126, 116, true, 4.1);
        this._desenharHexPlanters(ctx, 344, 120);
        this._desenharPegboard(ctx, 446, 112, 44, 48);
        this._desenharPrateleiraFlutuante(ctx, 530, 126, 142, true, 5.2);
        this._desenharTVParede(ctx, PROP_TV_VIEWZ, CANAIS_TV[this.tvCanalAndar.viewz], this.hoverProp === "tv_andar", false);
        this._desenharPrateleiraFlutuante(ctx, 932, 126, 138, true, 6.1);
        this._desenharJanelaFloresta(ctx, 1094, 104, 68, 86, true);

        // Quadro de métricas estilo pôster emoldurado
        arredondarRet(ctx, 735, 224, 160, 40, 6);
        ctx.fillStyle = "#1c241d";
        ctx.fill();
        ctx.strokeStyle = "#8a5a36";
        ctx.lineWidth = 2.2;
        ctx.stroke();
        for (let i = 0; i < 7; i++) {
          const h = 7 + Math.abs(Math.sin(this.tempo * 2.2 + i * 0.7)) * 19;
          ctx.fillStyle = i % 2 === 0 ? "#76cf7e" : "#ffca6a";
          ctx.fillRect(752 + i * 19, 256 - h, 11, h);
        }
      }

      this._desenharMonstera(ctx, 56, 336, 0.96);
      this._desenharMonstera(ctx, 1144, 336, 0.96);

      // Corredor de madeira
      arredondarRet(ctx, 24, 378, 1152, 56, 10);
      ctx.save();
      ctx.clip();
      this._desenharPisoMadeira(ctx, 24, 378, 1152, 56, "#362518", "rgba(0,0,0,0.22)");
      ctx.restore();
      ctx.strokeStyle = "#5c422c";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 224, 175, 0.14)";
      ctx.setLineDash([16, 20]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(46, CORREDOR_Y);
      ctx.lineTo(1024, CORREDOR_Y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cantinho do gatinho no fim do corredor de madeira (Haru no 2º, Fumaça no 1º)
      this._desenharCantinhoGato(ctx, this._cantinhoGatoPos(time), 1.0, this.hoverProp === "cantinho_gato");

      // Portal clicável para descer ao Térreo (Coffee Break compartilhado)
      const hoverPortal = this.hoverProp === "ir_terreo";
      arredondarRet(ctx, 24, 442, 552, 196, 14);
      ctx.fillStyle = hoverPortal ? "#33251a" : "#261b14";
      ctx.fill();
      ctx.strokeStyle = hoverPortal ? "#ffca57" : "rgba(232, 168, 98, 0.4)";
      ctx.lineWidth = hoverPortal ? 2.2 : 1.5;
      ctx.stroke();

      ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#f2be7e";
      ctx.textAlign = "left";
      ctx.fillText("☕ ACESSO AO TÉRREO • COFFEE BREAK COMPARTILHADO", 44, 466);

      ctx.font = "600 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#e3d4c0";
      ctx.textAlign = "center";
      ctx.fillText("Sala de madeira com TV, Lo-Fi ao vivo, café fresco e arcade", 300, 520);

      arredondarRet(ctx, 148, 548, 304, 38, 999);
      ctx.fillStyle = hoverPortal ? "#e8a862" : "rgba(232, 168, 98, 0.24)";
      ctx.fill();
      ctx.strokeStyle = "#e8a862";
      ctx.stroke();
      ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = hoverPortal ? "#1b140d" : "#f7e0c2";
      ctx.fillText("☕ Descer para o Coffee Break (Térreo) →", 300, 567);

      // Aprovação & Alertas
      this._desenharAprovacaoAlertas(ctx, time);

      this.personagens.forEach((p, id) => {
        if (!this._estaNaVisao(p.agente)) return;
        this._desenharMesaCriador(ctx, p, id, p.perfil.mesaAndar, true, false);
      });
    }

    _desenharAprovacaoAlertas(ctx, time) {
      arredondarRet(ctx, 604, 442, 572, 196, 14);
      ctx.fillStyle = "#281e17";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 202, 102, 0.36)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#ffca6a";
      ctx.textAlign = "left";
      ctx.fillText("⭐ APROVAÇÃO & ALERTAS", 622, 462);

      // Mesa executiva de nogueira do Vitor
      arredondarRet(ctx, 668, 496, 220, 44, 10);
      ctx.fillStyle = "#6e4628";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 202, 102, 0.55)";
      ctx.stroke();
      arredondarRet(ctx, 752, 504, 52, 22, 4);
      ctx.fillStyle = "#231b15";
      ctx.fill();
      ctx.fillStyle = "rgba(255, 210, 110, 0.72)";
      ctx.fillRect(758, 509, 40, 12);
      ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = "#ffe5a3";
      ctx.textAlign = "center";
      ctx.fillText("MESA DO VITOR", 778, 484);

      const temBloqueado = Array.from(this.personagens.values()).some((p) => timeDe(p.agente) === time && p.agente.estado === "bloqueado");
      arredondarRet(ctx, 988, 474, 158, 42, 8);
      ctx.fillStyle = "#2c1a16";
      ctx.fill();
      ctx.strokeStyle = temBloqueado ? "rgba(255, 114, 102, " + (0.55 + Math.sin(this.tempo * 6) * 0.35).toFixed(2) + ")" : "rgba(255, 114, 102, 0.35)";
      ctx.stroke();
      ctx.fillStyle = temBloqueado ? "#ff887d" : "#c7857c";
      ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText(temBloqueado ? "⚠ ATENÇÃO ATIVA" : "ALERTAS", 1067, 495);

      arredondarRet(ctx, 982, 526, 170, 92, 12);
      ctx.fillStyle = temBloqueado ? "rgba(255, 114, 102, 0.08)" : "rgba(255, 114, 102, 0.03)";
      ctx.fill();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(255, 114, 102, 0.28)";
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // =========================================================================
    // MESA DE CRIADOR (INSPIRADA DIRETAMENTE NA FOTO PRINCIPAL DO PINTEREST!)
    // Madeira nogueira + backlight LED âmbar + monitor vertical + horizontal +
    // mesa digitalizadora + tapete bege + luminária de bolinha + mini planta!
    // =========================================================================
    _desenharMesaCriador(ctx, p, id, pos, grande, ocultarEtiqueta) {
      const mx = pos.x;
      const my = pos.y;
      const w = grande ? 118 : 82;
      const h = grande ? 34 : 24;
      const ativo = p.agente.estado === "trabalhando";
      const ehSel = id === this.selecionadoId;

      // Tapete felpudo creme sob a estação (visão do andar)
      if (grande) {
        this._desenharTapeteShag(ctx, mx - 68, my - 38, 136, 70);
      }

      // LED backlight âmbar quente atrás da mesa (assinatura da referência!)
      const ledRaio = grande ? (ativo ? 68 : 48) : (ativo ? 48 : 34);
      const gm = ctx.createRadialGradient(mx, my - 22, 6, mx, my - 22, ledRaio);
      gm.addColorStop(0, ativo ? "rgba(255, 198, 102, 0.44)" : "rgba(255, 180, 86, 0.2)");
      gm.addColorStop(1, "rgba(255, 160, 60, 0)");
      ctx.fillStyle = gm;
      ctx.beginPath();
      ctx.arc(mx, my - 22, ledRaio, 0, Math.PI * 2);
      ctx.fill();

      // Sombra no piso
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      arredondarRet(ctx, mx - w / 2 - 2, my - h + 2, w + 4, h + 2, 7);
      ctx.fill();

      // Tampo de madeira nogueira com veio sutil
      arredondarRet(ctx, mx - w / 2, my - h - 5, w, h, 6);
      ctx.fillStyle = ativo ? "#855530" : "#6e4628";
      ctx.fill();
      ctx.strokeStyle = ehSel ? "#ffca57" : ativo ? "#ffb85c" : "#422a18";
      ctx.lineWidth = ehSel ? 2.2 : 1.3;
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 214, 160, 0.14)";
      ctx.fillRect(mx - w / 2 + 4, my - h - 3, w - 8, 2);

      // Desk mat bege tecido
      ctx.fillStyle = "#bda98d";
      ctx.fillRect(mx - (grande ? 28 : 18), my - 19, grande ? 56 : 36, grande ? 13 : 9);

      // Teclado mecânico compacto
      ctx.fillStyle = "#2b241f";
      ctx.fillRect(mx - 14, my - 17, 28, 5);

      // Monitor vertical (esquerda) + Monitor principal widescreen (centro)
      const vy = my - h - 4;
      arredondarRet(ctx, mx - (grande ? 36 : 26), vy - (grande ? 4 : 2), grande ? 14 : 10, grande ? 22 : 16, 2);
      ctx.fillStyle = "#191512";
      ctx.fill();
      ctx.fillStyle = ativo ? "#4e7a5a" : "#3a5042";
      ctx.fillRect(mx - (grande ? 34 : 24), vy - (grande ? 2 : 0), grande ? 10 : 6, grande ? 18 : 12);

      const mw = grande ? 44 : 32;
      arredondarRet(ctx, mx - mw / 2 + 2, vy + 1, mw, grande ? 15 : 12, 2);
      ctx.fillStyle = "#171412";
      ctx.fill();
      // Papel de parede floresta verde-sálvia no monitor ou barra viva quando trabalhando
      ctx.fillStyle = ativo ? "#1f3326" : "#31493a";
      ctx.fillRect(mx - mw / 2 + 4, vy + 3, mw - 4, grande ? 11 : 8);
      if (ativo) {
        for (let i = 0; i < 5; i++) {
          const bh = 2.5 + Math.abs(Math.sin(this.tempo * 6 + i * 1.1 + hashString(id))) * (grande ? 7 : 5);
          ctx.fillStyle = timeDe(p.agente) === "viewz" ? "#76cf7e" : "#ffca57";
          ctx.fillRect(mx - mw / 2 + 7 + i * ((mw - 10) / 5), vy + (grande ? 13 : 10) - bh, 3.2, bh);
        }
      } else {
        // Mini luz da floresta no wallpaper
        ctx.fillStyle = "rgba(255, 224, 150, 0.35)";
        ctx.fillRect(mx - 6, vy + 5, 12, 2);
      }

      // Luminária bolinha quente na ponta direita da mesa + vasinho na esquerda
      this._desenharLuminariaMesa(ctx, mx + w / 2 - (grande ? 13 : 9), my - h + (grande ? 4 : 3), grande ? 26 : 16);
      ctx.fillStyle = "#b56945";
      ctx.fillRect(mx - w / 2 + 5, my - h + 2, grande ? 8 : 6, grande ? 7 : 5);
      ctx.fillStyle = "#4e8554";
      ctx.beginPath();
      ctx.arc(mx - w / 2 + (grande ? 9 : 8), my - h, grande ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Cadeira ergonômica preta atrás da mesa
      if (grande) {
        arredondarRet(ctx, mx - 13, my + 2, 26, 12, 5);
        ctx.fillStyle = "#1d1b19";
        ctx.fill();
      }

      if (!ocultarEtiqueta) {
        ctx.font = "600 9.5px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = "rgba(245, 232, 212, 0.62)";
        ctx.textAlign = "center";
        ctx.fillText(p.perfil.nomeCurto.toUpperCase(), mx, my + 26);
      }
    }

    _desenharPersonagem(ctx, p, escala) {
      const id = p.agente.id;
      const estado = ESTADO_META[p.agente.estado] ? p.agente.estado : "parado";
      const meta = ESTADO_META[estado];
      const andando = p.filaRota.length > 0;
      const ehSel = id === this.selecionadoId;
      const ehHover = id === this.hoverId;
      const somEst = this._somEstado();
      const dancando = this.visao === "terreo" && somEst.tocando && !somEst.mudo;

      const jitterX = (estado === "bloqueado" && p.noDestino) ? Math.sin(this.tempo * 28 + hashString(id)) * 1.4 : 0;
      const bob = andando
        ? Math.abs(Math.sin(p.faseCaminhada)) * -3.5
        : dancando
          ? Math.abs(Math.sin(this.tempo * 5.2 + hashString(id))) * -3.2
          : estado === "esperando_aprovacao"
            ? Math.abs(Math.sin(this.tempo * 4.5)) * -4
            : Math.sin(this.tempo * 2.2 + hashString(id)) * -1;

      const sentado = this.visao === "terreo" && p.noDestino && !andando;
      const offsetSentado = sentado ? 4 : 0;

      ctx.save();
      ctx.globalAlpha = p.opacidade;
      ctx.translate(p.x + jitterX, p.y + p.pulo + offsetSentado);
      if (escala !== 1) ctx.scale(escala, escala);

      if (ehSel || ehHover || (!sentado && (estado === "esperando_aprovacao" || estado === "bloqueado" || estado === "trabalhando"))) {
        const pulse = 0.5 + 0.5 * Math.sin(this.tempo * (estado === "bloqueado" ? 7 : 3.5));
        const raio = ehSel ? 23 : 19 + pulse * 4;
        ctx.beginPath();
        ctx.ellipse(0, 4, raio, raio * 0.44, 0, 0, Math.PI * 2);
        ctx.strokeStyle = ehSel ? "#ffca57" : meta.cor;
        ctx.lineWidth = ehSel ? 2.4 : 1.5;
        ctx.globalAlpha = p.opacidade * (ehSel ? 0.92 : (estado === "trabalhando" ? 0.4 : 0.48 + pulse * 0.3));
        ctx.stroke();
        ctx.globalAlpha = p.opacidade;
      }

      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.ellipse(0, 4, 12, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      const swing = andando ? Math.sin(p.faseCaminhada) * 5.5 : 0;
      ctx.strokeStyle = "#261e18";
      ctx.lineWidth = 4.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (sentado) {
        // Joelhos dobradinhos descansando no sofá / poltrona / cadeira
        ctx.moveTo(-4, -4 + bob * 0.4);
        ctx.lineTo(-5, 2.5);
        ctx.moveTo(4, -4 + bob * 0.4);
        ctx.lineTo(5, 2.5);
      } else {
        ctx.moveTo(-4, -6 + bob);
        ctx.lineTo(-4 + swing, 3);
        ctx.moveTo(4, -6 + bob);
        ctx.lineTo(4 - swing, 3);
      }
      ctx.stroke();

      const digitando = this.visao !== "terreo" && !p.noTerreoPredio && estado === "trabalhando" && p.noDestino && !p.visitaQuadro;
      const acenando = this.visao !== "terreo" && estado === "esperando_aprovacao" && p.noDestino;
      const cafezinho = (estado === "parado" || estado === "concluido" || this.visao === "terreo") && p.noDestino;

      ctx.strokeStyle = p.perfil.cor;
      ctx.lineWidth = 4.2;
      if (acenando) {
        const wave = Math.sin(this.tempo * 7.5) * 6;
        ctx.beginPath();
        ctx.moveTo(8, -16 + bob);
        ctx.lineTo(15 + wave * 0.4, -31 + bob);
        ctx.moveTo(-8, -16 + bob);
        ctx.lineTo(-13, -8 + bob);
        ctx.stroke();
      } else if (digitando) {
        ctx.beginPath();
        ctx.moveTo(-8, -16 + bob);
        ctx.lineTo(-11, -22 + Math.sin(this.tempo * 20) * 2.5 + bob);
        ctx.moveTo(8, -16 + bob);
        ctx.lineTo(11, -22 + Math.cos(this.tempo * 20) * 2.5 + bob);
        ctx.stroke();
      } else {
        const armSwing = andando ? Math.cos(p.faseCaminhada) * 5 : 0;
        ctx.beginPath();
        ctx.moveTo(-8, -16 + bob);
        ctx.lineTo(-12 - armSwing * 0.4, -8 + bob);
        ctx.moveTo(8, -16 + bob);
        ctx.lineTo(12 + armSwing * 0.4, -9 + bob);
        ctx.stroke();
        if (cafezinho) {
          ctx.fillStyle = "#f2e4cf";
          ctx.fillRect(11, -13 + bob, 6, 6);
          ctx.fillStyle = "#5c3b24";
          ctx.fillRect(12, -12 + bob, 4, 2);
        }
      }

      arredondarRet(ctx, -9, -21 + bob, 18, 16, 6);
      ctx.fillStyle = p.perfil.cor;
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (p.perfil.acessorio === "gravata") {
        ctx.fillStyle = "#261a12";
        ctx.beginPath();
        ctx.moveTo(0, -19 + bob);
        ctx.lineTo(-2.5, -11 + bob);
        ctx.lineTo(0, -8 + bob);
        ctx.lineTo(2.5, -11 + bob);
        ctx.closePath();
        ctx.fill();
      }

      const cy = -29 + bob;
      ctx.fillStyle = p.perfil.pele;
      ctx.beginPath();
      ctx.arc(0, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.perfil.cabelo;
      ctx.beginPath();
      ctx.arc(0, cy - 2, 10, Math.PI, 0, false);
      ctx.fill();

      if (p.perfil.acessorio === "fone") {
        ctx.strokeStyle = "#1b1612";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, cy - 1, 10.6, Math.PI * 1.05, Math.PI * -0.05, false);
        ctx.stroke();
        ctx.fillStyle = meta.cor;
        ctx.fillRect(-12, cy - 3, 3.6, 7);
        ctx.fillRect(8.4, cy - 3, 3.6, 7);
      } else if (p.perfil.acessorio === "boina") {
        ctx.fillStyle = p.perfil.corEscura;
        ctx.beginPath();
        ctx.ellipse(1, cy - 9, 10.5, 4.5, -0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.perfil.acessorio === "bone") {
        ctx.fillStyle = p.perfil.corEscura;
        ctx.beginPath();
        ctx.arc(0, cy - 3, 10.2, Math.PI, 0, false);
        ctx.fill();
        ctx.fillRect(p.olhandoDir > 0 ? 2 : -14, cy - 4, 12, 3);
      } else if (p.perfil.acessorio === "viseira") {
        ctx.fillStyle = "#5db88a";
        ctx.fillRect(-9, cy - 6, 18, 3.5);
      }

      // Adereço sazonal temático em cada data comemorativa do Brasil
      const evId = this.evento ? this.evento.id : "padrao";
      if (evId === "natal") {
        // Gorro de Papai Noel
        ctx.fillStyle = "#d94336";
        ctx.beginPath();
        ctx.moveTo(-10, cy - 6);
        ctx.lineTo(1, cy - 20);
        ctx.lineTo(10, cy - 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#f7f1e8";
        ctx.beginPath();
        ctx.arc(2, cy - 20, 3, 0, Math.PI * 2);
        ctx.fill();
        arredondarRet(ctx, -11, cy - 9, 22, 4.5, 2.2);
        ctx.fill();
      } else if (evId === "pascoa") {
        // Orelhinhas de coelho
        ctx.fillStyle = "#f7e8d8";
        ctx.beginPath();
        ctx.ellipse(-4.5, cy - 15, 2.8, 7, -0.16, 0, Math.PI * 2);
        ctx.ellipse(4.5, cy - 15, 2.8, 7, 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f7b5ca";
        ctx.beginPath();
        ctx.ellipse(-4.5, cy - 15, 1.3, 4.2, -0.16, 0, Math.PI * 2);
        ctx.ellipse(4.5, cy - 15, 1.3, 4.2, 0.16, 0, Math.PI * 2);
        ctx.fill();
      } else if (evId === "festa_junina") {
        // Chapéu de palha junino com fita vermelha
        ctx.fillStyle = "#e8c468";
        ctx.beginPath();
        ctx.ellipse(0, cy - 7, 13.5, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, cy - 7, 7.6, Math.PI, 0, false);
        ctx.fill();
        ctx.fillStyle = "#d94b43";
        ctx.fillRect(-7.5, cy - 9.5, 15, 2.3);
      } else if (evId === "halloween") {
        // Chapéu de bruxa com fivela âmbar
        ctx.fillStyle = "#2b1d3d";
        ctx.beginPath();
        ctx.ellipse(0, cy - 6.5, 13, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-7.5, cy - 7);
        ctx.lineTo(1.5, cy - 22);
        ctx.lineTo(7.5, cy - 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ff8c38";
        ctx.fillRect(-7.2, cy - 9.2, 14.4, 2.4);
        ctx.fillStyle = "#ffca57";
        ctx.fillRect(-2.2, cy - 9.8, 4.4, 3.6);
      } else if (evId === "carnaval") {
        // Pluma colorida + máscara veneziana discreta
        ctx.fillStyle = "#ff6b9d";
        ctx.beginPath();
        ctx.ellipse(5, cy - 15, 3, 6.5, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4ad6b8";
        ctx.beginPath();
        ctx.ellipse(1, cy - 16, 2.4, 5.5, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffca57";
        ctx.beginPath();
        ctx.ellipse(0, cy + 0.5, 8.2, 3.1, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (evId === "ano_novo") {
        // Chapeuzinho dourado de réveillon
        ctx.fillStyle = "#f4be55";
        ctx.beginPath();
        ctx.moveTo(-7, cy - 7);
        ctx.lineTo(0, cy - 20);
        ctx.lineTo(7, cy - 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fff8df";
        ctx.beginPath();
        ctx.arc(0, cy - 20.5, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (evId === "independencia") {
        // Faixa verde e amarela na testa
        ctx.fillStyle = "#3ca35d";
        ctx.fillRect(-9.5, cy - 7.5, 19, 3.2);
        ctx.fillStyle = "#f4be55";
        ctx.fillRect(-9.5, cy - 5.2, 19, 1.8);
      } else if (evId === "criancas") {
        // Boné de hélice girando
        ctx.fillStyle = "#7abaff";
        ctx.beginPath();
        ctx.arc(0, cy - 5, 9.2, Math.PI, 0, false);
        ctx.fill();
        ctx.fillStyle = "#ff7b7b";
        ctx.fillRect(-2, cy - 14.5, 4, 2);
        ctx.strokeStyle = "#ffca57";
        ctx.lineWidth = 2;
        const propW = 4 + Math.abs(Math.sin(this.tempo * 11)) * 7;
        ctx.beginPath();
        ctx.moveTo(-propW, cy - 15.5);
        ctx.lineTo(propW, cy - 15.5);
        ctx.stroke();
      } else if (evId === "consciencia_negra") {
        // Faixa dourada e terracota
        ctx.fillStyle = "#e07a3c";
        ctx.fillRect(-9.5, cy - 7.8, 19, 3.4);
        ctx.fillStyle = "#f4be55";
        ctx.fillRect(-3.2, cy - 7.8, 6.4, 3.4);
      }

      const olhoOffsetX = andando ? p.olhandoDir * 1.6 : 0;
      if (p.piscando) {
        ctx.strokeStyle = "#1a1410";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-4.5 + olhoOffsetX, cy + 1);
        ctx.lineTo(-2 + olhoOffsetX, cy + 1);
        ctx.moveTo(2 + olhoOffsetX, cy + 1);
        ctx.lineTo(4.5 + olhoOffsetX, cy + 1);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#1c1510";
        ctx.beginPath();
        ctx.arc(-3.3 + olhoOffsetX, cy + 1, 1.5, 0, Math.PI * 2);
        ctx.arc(3.3 + olhoOffsetX, cy + 1, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (p.perfil.acessorio === "oculos") {
        ctx.strokeStyle = "#f2e4cf";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-6.2 + olhoOffsetX, cy - 1.5, 5.4, 4.6);
        ctx.strokeRect(0.8 + olhoOffsetX, cy - 1.5, 5.4, 4.6);
      }

      const label = p.perfil.nomeCurto;
      ctx.font = "700 10px 'Segoe UI', system-ui, sans-serif";
      const tw = ctx.measureText(label).width;
      const extraDot = this.visao === "terreo" || p.noTerreoPredio ? 10 : 0;
      arredondarRet(ctx, -(tw + extraDot) / 2 - 6, 8, tw + extraDot + 12, 15, 6);
      ctx.fillStyle = ehSel ? "rgba(255, 202, 87, 0.96)" : "rgba(26, 18, 13, 0.9)";
      ctx.fill();
      ctx.strokeStyle = ehSel ? "#fff6e5" : meta.cor;
      ctx.lineWidth = 1;
      ctx.stroke();
      if (extraDot) {
        const tm = timeDe(p.agente);
        ctx.fillStyle = tm === "clipfy" ? "#6dc4ff" : tm === "viewz" ? "#76cf7e" : "#ffca57";
        ctx.beginPath();
        ctx.arc(-(tw + extraDot) / 2 + 2, 15.5, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = ehSel ? "#1b140d" : "#f7eee0";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, extraDot / 2, 15.5);

      ctx.restore();
    }

    _desenharGato(ctx, g, escala) {
      const andando = g.pose === "andando";
      const dormindo = g.pose === "dormindo";
      const hover = this.hoverGato === g.id;
      const wag = Math.sin(this.tempo * (g.carinhoTimer > 0 ? 11 : 3.2) + hashString(g.id)) * 4;
      const corRabo = g.estilo === "siames" ? g.detalhe : g.corpo;
      const corOrelha = g.estilo === "siames" ? g.detalhe : g.corpo;

      ctx.save();
      ctx.translate(g.x, g.y + g.pulo);
      if (escala !== 1) ctx.scale(escala, escala);

      // Sombra suave no chão
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.ellipse(0, 3, dormindo ? 15 : 13, 4.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Espelha horizontalmente para o lado que o gatinho olha
      ctx.save();
      ctx.scale(g.dir, 1);

      // Rabinho curvado animado
      ctx.strokeStyle = corRabo;
      ctx.lineWidth = 3.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (dormindo) {
        ctx.moveTo(-10, -3);
        ctx.quadraticCurveTo(-15, -1, -6, 1.5);
      } else {
        ctx.moveTo(-10, -6);
        ctx.quadraticCurveTo(-19, -12 + wag * 0.5, -16, -21 + wag * 0.4);
      }
      ctx.stroke();

      if (dormindo) {
        // Bolinha enrolada dormindo
        ctx.fillStyle = g.corpo;
        ctx.beginPath();
        ctx.ellipse(0, -4.5, 12.5, 7.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.2)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Listrinhas / manchinhas nas costas
        if (g.estilo === "listrado") {
          ctx.strokeStyle = g.detalhe;
          ctx.lineWidth = 1.6;
          [-5, -1, 3].forEach((lx) => {
            ctx.beginPath();
            ctx.moveTo(lx, -10.5);
            ctx.lineTo(lx - 1, -5.5);
            ctx.stroke();
          });
        }

        // Cabeça repousada à frente
        const hx = 9;
        const hy = -6.5;
        ctx.fillStyle = g.estilo === "siames" ? "#dcc6a4" : g.corpo;
        ctx.beginPath();
        ctx.arc(hx, hy, 6.2, 0, Math.PI * 2);
        ctx.fill();

        // Orelhas pontudas
        ctx.fillStyle = corOrelha;
        ctx.beginPath();
        ctx.moveTo(hx - 5, hy - 3);
        ctx.lineTo(hx - 3, hy - 10.5);
        ctx.lineTo(hx, hy - 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(hx + 1, hy - 4.5);
        ctx.lineTo(hx + 4, hy - 10.5);
        ctx.lineTo(hx + 5.5, hy - 3);
        ctx.closePath();
        ctx.fill();

        // Olhinho fechado fofo
        ctx.strokeStyle = "#1c1510";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(hx + 1.8, hy - 0.5, 1.8, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
      } else {
        // Patinhas (andando ou sentadas)
        const stride = andando ? Math.sin(g.fasePasso) * 3.5 : 0;
        const corPata = g.estilo === "siames" ? g.detalhe : g.estilo === "frajola" ? g.barriga : g.corpo;
        ctx.strokeStyle = corPata;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-6, -3);
        ctx.lineTo(-6 + stride, 2.5);
        ctx.moveTo(5, -3);
        ctx.lineTo(5 - stride, 2.5);
        ctx.stroke();

        // Corpo
        ctx.fillStyle = g.corpo;
        ctx.beginPath();
        if (g.pose === "sentado") {
          ctx.ellipse(-1, -7.5, 8.2, 7.6, -0.1, 0, Math.PI * 2);
        } else {
          ctx.ellipse(-1, -7, 10.5, 6.2, 0, 0, Math.PI * 2);
        }
        ctx.fill();

        // Peitinho claro (frajola) ou listras (laranjinha)
        if (g.estilo === "frajola") {
          ctx.fillStyle = g.barriga;
          ctx.beginPath();
          ctx.ellipse(4.5, -6, 3.6, 4.4, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (g.estilo === "listrado") {
          ctx.strokeStyle = g.detalhe;
          ctx.lineWidth = 1.6;
          [-6, -2, 2].forEach((lx) => {
            ctx.beginPath();
            ctx.moveTo(lx, -12.5);
            ctx.lineTo(lx - 1.5, -7);
            ctx.stroke();
          });
        }

        // Cabeça (inclinada para baixo com leve movimento quando comendo/bebendo)
        const comendo = g.pose === "comendo";
        const bico = comendo ? Math.sin(this.tempo * 9.5) * 1.8 + 4.5 : 0;
        const hx = comendo ? 10 : 8;
        const hy = (g.pose === "sentado" ? -14 : -11.5) + bico;
        ctx.fillStyle = g.corpo;
        ctx.beginPath();
        ctx.arc(hx, hy, 6.8, 0, Math.PI * 2);
        ctx.fill();

        if (g.estilo === "siames") {
          ctx.fillStyle = g.detalhe;
          ctx.beginPath();
          ctx.ellipse(hx + 2.5, hy + 1, 3.8, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Orelhas pontudas com interior rosado
        ctx.fillStyle = corOrelha;
        ctx.beginPath();
        ctx.moveTo(hx - 5.5, hy - 3);
        ctx.lineTo(hx - 4, hy - 12);
        ctx.lineTo(hx + 0.5, hy - 5.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(hx + 1, hy - 5.5);
        ctx.lineTo(hx + 5, hy - 12);
        ctx.lineTo(hx + 6, hy - 3);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#e5a3a3";
        ctx.beginPath();
        ctx.moveTo(hx - 4.2, hy - 5);
        ctx.lineTo(hx - 3.6, hy - 9.2);
        ctx.lineTo(hx - 1.2, hy - 6);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(hx + 2, hy - 6);
        ctx.lineTo(hx + 4.4, hy - 9.2);
        ctx.lineTo(hx + 5, hy - 5);
        ctx.closePath();
        ctx.fill();

        // Coleirinha fofa com guizo dourado
        ctx.strokeStyle = g.coleira;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(3, hy + 5.8);
        ctx.lineTo(9.5, hy + 5.8);
        ctx.stroke();

        // Olhinhos (piscando ou brilhando)
        if (g.piscando || g.carinhoTimer > 1.5) {
          ctx.strokeStyle = "#1c1510";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(hx + 2.2, hy - 0.5, 1.8, 1.1 * Math.PI, 1.9 * Math.PI);
          ctx.stroke();
        } else {
          ctx.fillStyle = g.olhos;
          ctx.beginPath();
          ctx.arc(hx + 2.5, hy - 0.8, 1.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#151210";
          ctx.beginPath();
          ctx.arc(hx + 2.9, hy - 0.8, 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        // Narizinho rosa e bigodes
        ctx.fillStyle = "#e88d93";
        ctx.beginPath();
        ctx.arc(hx + 6.4, hy + 1.2, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,248,236,0.55)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(hx + 6.5, hy + 1.6);
        ctx.lineTo(hx + 11, hy + 0.6);
        ctx.moveTo(hx + 6.5, hy + 2.2);
        ctx.lineTo(hx + 11, hy + 3);
        ctx.stroke();
      }
      ctx.restore();

      // Nome discreto só quando passa o mouse ou logo após receber carinho
      if (hover || g.carinhoTimer > 0) {
        const tag = "🐱 " + g.nome;
        ctx.font = "700 9.5px 'Segoe UI', system-ui, sans-serif";
        const tw = ctx.measureText(tag).width;
        arredondarRet(ctx, -tw / 2 - 6, -34, tw + 12, 15, 7);
        ctx.fillStyle = "rgba(26, 18, 13, 0.92)";
        ctx.fill();
        ctx.strokeStyle = g.coleira;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#fff1d9";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag, 0, -26.5);
      }

      ctx.restore();
    }

    _desenharCantinhoGato(ctx, pos, escala, hover) {
      const s = escala || 1;
      const cx = pos.cama.x;
      const cy = pos.cama.y;
      const ax = pos.agua.x;
      const ay = pos.agua.y;
      const fx = pos.comida.x;
      const fy = pos.comida.y;

      ctx.save();
      // Tapetinho tecido sob a caminha e os potinhos
      const matX = cx - 26 * s;
      const matY = cy - 16 * s;
      const matW = (fx - cx) + 42 * s;
      const matH = 34 * s;
      arredondarRet(ctx, matX, matY, matW, matH, 9 * s);
      ctx.fillStyle = "rgba(218, 198, 170, 0.2)";
      ctx.fill();
      ctx.strokeStyle = hover ? "rgba(255, 202, 87, 0.7)" : "rgba(235, 218, 192, 0.22)";
      ctx.lineWidth = hover ? 1.6 : 1;
      ctx.stroke();

      // Caminha redonda fofinha
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4 * s, 21 * s, 10.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pos.corCama;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 20 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = hover ? "#ffca57" : "rgba(255, 232, 198, 0.35)";
      ctx.lineWidth = hover ? 1.8 : 1.1;
      ctx.stroke();

      // Almofada interna creme
      ctx.fillStyle = "#ebd8be";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1 * s, 13.5 * s, 6.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // Caco de água (tigela de barro com água azulzinha e brilho animado)
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(ax, ay + 4 * s, 8.5 * s, 4 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8f4f30";
      ctx.beginPath();
      ctx.ellipse(ax, ay + 1.5 * s, 8 * s, 4.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c47952";
      ctx.beginPath();
      ctx.ellipse(ax, ay - 1 * s, 8.2 * s, 4 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#6ec6f0";
      ctx.beginPath();
      ctx.ellipse(ax, ay - 1 * s, 6.2 * s, 2.8 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Brilho sutil na água
      const shimmer = 0.45 + 0.35 * Math.sin(this.tempo * 3.2 + ax);
      ctx.fillStyle = "rgba(235, 250, 255, " + shimmer.toFixed(2) + ")";
      ctx.beginPath();
      ctx.ellipse(ax - 1.5 * s, ay - 1.4 * s, 2.3 * s, 0.9 * s, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Caco de comida (tigela de barro com ração)
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(fx, fy + 4 * s, 8.5 * s, 4 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#874a2d";
      ctx.beginPath();
      ctx.ellipse(fx, fy + 1.5 * s, 8 * s, 4.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b56945";
      ctx.beginPath();
      ctx.ellipse(fx, fy - 1 * s, 8.2 * s, 4 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3d2412";
      ctx.beginPath();
      ctx.ellipse(fx, fy - 1 * s, 6.2 * s, 2.8 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Grãozinhos de ração
      const graos = [
        [-2.8, -1.2, "#784d2c"], [0.4, -2.0, "#5c3a21"], [2.6, -1.0, "#784d2c"],
        [-0.8, -0.4, "#8a5a32"], [1.4, -0.1, "#5c3a21"], [-3.2, 0.2, "#5c3a21"]
      ];
      graos.forEach((gr) => {
        ctx.fillStyle = gr[2];
        ctx.beginPath();
        ctx.arc(fx + gr[0] * s, fy + gr[1] * s, 1.45 * s, 0, Math.PI * 2);
        ctx.fill();
      });

      // Dica flutuante no hover
      if (hover) {
        const tag = "🍖 Servir ração e água";
        ctx.font = "700 9.5px 'Segoe UI', system-ui, sans-serif";
        const tw = ctx.measureText(tag).width;
        const tx = Math.max(tw / 2 + 8, Math.min(WORLD_W - tw / 2 - 8, (cx + fx) / 2));
        arredondarRet(ctx, tx - tw / 2 - 6, cy - 30, tw + 12, 16, 7);
        ctx.fillStyle = "rgba(26, 18, 13, 0.94)";
        ctx.fill();
        ctx.strokeStyle = "#ffca57";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#fff1d9";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag, tx, cy - 22);
      }

      ctx.restore();
    }

    _desenharBandeirinhas(ctx, x, y, w, cores, tamanho) {
      if (!cores || cores.length === 0) return;
      const step = tamanho + 4;
      const n = Math.floor(w / step);
      ctx.strokeStyle = "rgba(255, 238, 204, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y + 8, x + w, y);
      ctx.stroke();

      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const bx = x + t * w;
        const sag = 4 * t * (1 - t) * 8;
        const by = y + sag;
        ctx.fillStyle = cores[i % cores.length];
        ctx.beginPath();
        ctx.moveTo(bx - tamanho * 0.48, by);
        ctx.lineTo(bx + tamanho * 0.48, by);
        ctx.lineTo(bx, by + tamanho * 0.92);
        ctx.closePath();
        ctx.fill();
      }
    }

    // --- NATAL: guirlanda de pinheiro com pisca-pisca + árvore com presentes ---
    _desenharGuirlandaPiscaNatal(ctx, x, y, w, compacto) {
      const swags = compacto ? 7 : 6;
      const swagW = w / swags;
      const droop = compacto ? 9 : 13;
      const cores = ["#ff5a52", "#ffca57", "#5ee089", "#fff2c9"];

      for (let i = 0; i < swags; i++) {
        const x0 = x + i * swagW;
        const x1 = x0 + swagW;
        const xm = (x0 + x1) / 2;

        // Folhagem escura da guirlanda
        ctx.strokeStyle = "#20472c";
        ctx.lineWidth = compacto ? 7 : 9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.quadraticCurveTo(xm, y + droop, x1, y);
        ctx.stroke();

        ctx.strokeStyle = "#326b42";
        ctx.lineWidth = compacto ? 3.8 : 5;
        ctx.beginPath();
        ctx.moveTo(x0, y - 0.8);
        ctx.quadraticCurveTo(xm, y + droop - 1, x1, y - 0.8);
        ctx.stroke();

        // Pisca-pisca colorido ao longo de cada arco
        const leds = compacto ? 5 : 6;
        for (let k = 1; k < leds; k++) {
          const t = k / leds;
          const bx = x0 + t * swagW;
          const by = y + 4 * t * (1 - t) * (droop * 0.52) + 1.5;
          const cor = cores[(i * 3 + k) % cores.length];
          const pulse = 0.6 + 0.4 * Math.sin(this.tempo * 3.6 + i * 1.1 + k * 0.9);
          ctx.save();
          ctx.globalAlpha = pulse * 0.52;
          ctx.fillStyle = cor;
          ctx.beginPath();
          ctx.arc(bx, by, compacto ? 6.5 : 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.72 + pulse * 0.28;
          ctx.beginPath();
          ctx.arc(bx, by, compacto ? 2.1 : 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Lacinho vermelho nos encontros da guirlanda
        if (i > 0) {
          ctx.fillStyle = "#d94336";
          ctx.beginPath();
          ctx.ellipse(x0 - 3, y + 1, 3.2, 2.2, -0.35, 0, Math.PI * 2);
          ctx.ellipse(x0 + 3, y + 1, 3.2, 2.2, 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffca57";
          ctx.beginPath();
          ctx.arc(x0, y + 1, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.lineCap = "butt";
    }

    _desenharArvoreNatal(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.ellipse(0, 12, 19, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tronquinho
      ctx.fillStyle = "#5c3b24";
      ctx.fillRect(-3.5, 4, 7, 8);
      // 3 camadas de pinheiro
      const camadas = [
        { y: -4, w: 18, h: 15, c: "#285736" },
        { y: -15, w: 14, h: 14, c: "#326b42" },
        { y: -25, w: 10, h: 12, c: "#3d804e" }
      ];
      camadas.forEach((cm) => {
        ctx.fillStyle = cm.c;
        ctx.beginPath();
        ctx.moveTo(0, cm.y - cm.h);
        ctx.lineTo(-cm.w, cm.y + 8);
        ctx.lineTo(cm.w, cm.y + 8);
        ctx.closePath();
        ctx.fill();
      });
      // Bolinhas piscando
      const bolinhas = [
        [-6, -2, "#ff6b6b"], [6, -1, "#ffca57"], [-3, -12, "#fff0c2"],
        [5, -10, "#ff6b6b"], [0, -21, "#ffca57"]
      ];
      bolinhas.forEach((b, idx) => {
        const alfa = 0.65 + 0.35 * Math.sin(this.tempo * 3.2 + idx * 1.4);
        ctx.globalAlpha = alfa;
        ctx.fillStyle = b[2];
        ctx.beginPath();
        ctx.arc(b[0], b[1], 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      // Estrela no topo
      ctx.fillStyle = "#ffe07d";
      ctx.beginPath();
      ctx.arc(0, -37, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 224, 125, 0.35)";
      ctx.beginPath();
      ctx.arc(0, -37, 9, 0, Math.PI * 2);
      ctx.fill();

      // Caixinhas de presente na base
      const presentes = [
        { px: -14, py: 7, pw: 9, ph: 7, cor: "#d94336", fita: "#ffca57" },
        { px: 7, py: 8, pw: 8, ph: 6, cor: "#3e80c4", fita: "#f7efe2" },
        { px: -3, py: 9, pw: 7, ph: 5.5, cor: "#f4be55", fita: "#d94336" }
      ];
      presentes.forEach((pr) => {
        ctx.fillStyle = pr.cor;
        ctx.fillRect(pr.px, pr.py, pr.pw, pr.ph);
        ctx.fillStyle = pr.fita;
        ctx.fillRect(pr.px + pr.pw / 2 - 0.9, pr.py, 1.8, pr.ph);
        ctx.fillRect(pr.px, pr.py + pr.ph / 2 - 0.8, pr.pw, 1.6);
      });
      ctx.restore();
    }

    // --- FESTA JUNINA: fogueira animada (além das bandeirinhas e balõezinhos) ---
    _desenharFogueiraJunina(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      const glow = ctx.createRadialGradient(0, -4, 2, 0, -4, 28);
      glow.addColorStop(0, "rgba(255, 168, 66, 0.42)");
      glow.addColorStop(1, "rgba(255, 120, 40, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -4, 28, 0, Math.PI * 2);
      ctx.fill();

      // Lenha cruzada
      ctx.strokeStyle = "#6e4226";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-12, 8); ctx.lineTo(12, 2);
      ctx.moveTo(12, 8); ctx.lineTo(-12, 2);
      ctx.stroke();
      ctx.lineCap = "butt";

      // Chamas animadas
      const f = Math.sin(this.tempo * 9 + x) * 2.2;
      ctx.fillStyle = "#e85d2a";
      ctx.beginPath();
      ctx.moveTo(-9, 4);
      ctx.quadraticCurveTo(-5, -14 + f, 0, -18 - f * 0.6);
      ctx.quadraticCurveTo(6, -12 - f, 9, 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ffca57";
      ctx.beginPath();
      ctx.moveTo(-5, 4);
      ctx.quadraticCurveTo(-2, -9 - f * 0.5, 0, -11 + f * 0.4);
      ctx.quadraticCurveTo(3, -8, 5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // --- HALLOWEEN: teias de aranha, aranhas, fantasminhas e morcegos pendurados + abóbora e caveira ---
    _desenharTopoHalloween(ctx, x, y, w, compacto) {
      // Teias de aranha nos dois cantos
      const raio = compacto ? 28 : 42;
      const desenharTeia = (tx, dir) => {
        ctx.strokeStyle = "rgba(235, 224, 245, 0.42)";
        ctx.lineWidth = 1;
        for (let r = 0; r <= 3; r++) {
          const ang = (r / 3) * (Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(tx, y);
          ctx.lineTo(tx + Math.cos(ang) * raio * dir, y + Math.sin(ang) * raio);
          ctx.stroke();
        }
        [0.38, 0.68, 0.96].forEach((f) => {
          ctx.beginPath();
          ctx.arc(tx, y, raio * f, dir > 0 ? 0 : Math.PI / 2, dir > 0 ? Math.PI / 2 : Math.PI);
          ctx.stroke();
        });
      };
      desenharTeia(x, 1);
      desenharTeia(x + w, -1);

      // Fio escuro atravessando com aranhas, fantasminhas e morcegos pendurados
      ctx.strokeStyle = "rgba(42, 26, 48, 0.65)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y + 1);
      ctx.lineTo(x + w, y + 1);
      ctx.stroke();

      const itens = compacto ? [0.18, 0.34, 0.50, 0.66, 0.82] : [0.16, 0.32, 0.50, 0.68, 0.84];
      itens.forEach((frac, i) => {
        const px = x + w * frac;
        const compFio = (compacto ? 12 : 18) + (i % 2) * (compacto ? 7 : 10);
        const sway = Math.sin(this.tempo * 2.1 + i * 1.6) * 2.4;
        const py = y + compFio;
        ctx.strokeStyle = "rgba(220, 210, 232, 0.45)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(px, y);
        ctx.lineTo(px + sway, py);
        ctx.stroke();

        const ex = px + sway;
        if (i % 3 === 0) {
          // Araninha escura com olhos laranja
          ctx.fillStyle = "#16101a";
          ctx.beginPath();
          ctx.arc(ex, py + 2, compacto ? 3.5 : 4.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#16101a";
          ctx.lineWidth = 1;
          [-1, 1].forEach((side) => {
            ctx.beginPath();
            ctx.moveTo(ex, py + 2); ctx.lineTo(ex + side * 6, py - 1);
            ctx.moveTo(ex, py + 3); ctx.lineTo(ex + side * 6.5, py + 3);
            ctx.moveTo(ex, py + 4); ctx.lineTo(ex + side * 5.5, py + 7);
            ctx.stroke();
          });
          ctx.fillStyle = "#ff8c38";
          ctx.fillRect(ex - 2, py + 1.5, 1.3, 1.3);
          ctx.fillRect(ex + 0.8, py + 1.5, 1.3, 1.3);
        } else if (i % 3 === 1) {
          // Fantasminha fofo balançando
          const s = compacto ? 0.85 : 1.1;
          ctx.fillStyle = "rgba(244, 240, 250, 0.92)";
          ctx.beginPath();
          ctx.arc(ex, py, 5.2 * s, Math.PI, 0, false);
          ctx.lineTo(ex + 5.2 * s, py + 7.5 * s);
          ctx.lineTo(ex + 2 * s, py + 5.5 * s);
          ctx.lineTo(ex, py + 7.5 * s);
          ctx.lineTo(ex - 2 * s, py + 5.5 * s);
          ctx.lineTo(ex - 5.2 * s, py + 7.5 * s);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#261830";
          ctx.beginPath();
          ctx.arc(ex - 1.8 * s, py + 0.5, 1.0 * s, 0, Math.PI * 2);
          ctx.arc(ex + 1.8 * s, py + 0.5, 1.0 * s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Morceguinho pendurado
          const s = compacto ? 0.9 : 1.15;
          ctx.fillStyle = "#21152b";
          ctx.beginPath();
          ctx.moveTo(ex, py + 1);
          ctx.lineTo(ex - 8 * s, py + 4 * s);
          ctx.lineTo(ex - 4 * s, py - 2 * s);
          ctx.lineTo(ex + 4 * s, py - 2 * s);
          ctx.lineTo(ex + 8 * s, py + 4 * s);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#ffca57";
          ctx.fillRect(ex - 2, py + 1, 1.2, 1.2);
          ctx.fillRect(ex + 1, py + 1, 1.2, 1.2);
        }
      });
    }

    _desenharAboboraECaveira(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      // Sombra conjunta
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.ellipse(2, 7.5, 19, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Abóbora Jack-o'-lantern à esquerda
      ctx.fillStyle = "#4d7344";
      ctx.fillRect(-8.5, -9.5, 3, 5);
      ctx.fillStyle = "#e07324";
      ctx.beginPath();
      ctx.ellipse(-7, 0, 10.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const glow = 0.72 + 0.28 * Math.sin(this.tempo * 5.2 + x);
      ctx.fillStyle = "rgba(255, 224, 120, " + glow.toFixed(2) + ")";
      ctx.beginPath();
      ctx.moveTo(-11.5, -1); ctx.lineTo(-9, -3); ctx.lineTo(-8, 0); ctx.closePath();
      ctx.moveTo(-2.5, -1); ctx.lineTo(-5, -3); ctx.lineTo(-6, 0); ctx.closePath();
      ctx.fill();
      ctx.fillRect(-10.5, 2.5, 7, 1.8);

      // Caveira estilizada ao lado direito
      ctx.fillStyle = "#efe8da";
      ctx.beginPath();
      ctx.arc(10.5, -1.5, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(6.2, 2.2, 8.6, 5.2);
      ctx.fillStyle = "#261a24";
      ctx.beginPath();
      ctx.arc(8.1, -1.2, 1.9, 0, Math.PI * 2);
      ctx.arc(12.9, -1.2, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(10.5, 0.8); ctx.lineTo(9.4, 3); ctx.lineTo(11.6, 3); ctx.closePath();
      ctx.fill();
      ctx.fillRect(7.6, 4.4, 1.2, 2.8);
      ctx.fillRect(9.9, 4.4, 1.2, 2.8);
      ctx.fillRect(12.2, 4.4, 1.2, 2.8);
      ctx.restore();
    }

    // --- PÁSCOA: ramo floral com ovinhos + cesta com orelhinhas ---
    _desenharGuirlandaPascoa(ctx, x, y, w, compacto) {
      const arcos = compacto ? 6 : 5;
      const aw = w / arcos;
      const cores = ["#f7b5ca", "#b9e8d3", "#fbe29f", "#c9c4f7"];
      for (let i = 0; i < arcos; i++) {
        const x0 = x + i * aw;
        const x1 = x0 + aw;
        const xm = (x0 + x1) / 2;
        ctx.strokeStyle = "#5d9468";
        ctx.lineWidth = compacto ? 2.6 : 3.2;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.quadraticCurveTo(xm, y + (compacto ? 9 : 13), x1, y);
        ctx.stroke();

        // Florzinhas pastel + mini ovinhos pendurados
        for (let k = 1; k <= 3; k++) {
          const t = k / 4;
          const bx = x0 + t * aw;
          const by = y + 4 * t * (1 - t) * (compacto ? 9 : 13);
          if (k === 2) {
            ctx.fillStyle = cores[i % cores.length];
            ctx.beginPath();
            ctx.ellipse(bx, by + 5, compacto ? 3.2 : 4, compacto ? 4.2 : 5.2, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = cores[(i + k) % cores.length];
            ctx.beginPath();
            ctx.arc(bx, by, compacto ? 3 : 3.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fff5cc";
            ctx.beginPath();
            ctx.arc(bx, by, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    _desenharOvosPascoa(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      // Cesta de vime + ovinhos pastel + orelhinha de chocolate
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.ellipse(0, 8, 15, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Orelhinhas de chocolate atrás dos ovos
      ctx.fillStyle = "#5c3620";
      ctx.beginPath();
      ctx.ellipse(-6, -8, 2.5, 6.5, -0.18, 0, Math.PI * 2);
      ctx.ellipse(-1, -8.5, 2.5, 6.5, 0.14, 0, Math.PI * 2);
      ctx.fill();
      // Ovos dentro da cesta
      const ovos = [
        { ox: -7, oy: -2, cor: "#f7b5ca", faixa: "#fff2bd" },
        { ox: 2, oy: -3, cor: "#b9e8d3", faixa: "#c9c4f7" },
        { ox: 8, oy: -1, cor: "#fbe29f", faixa: "#f7b5ca" }
      ];
      ovos.forEach((o) => {
        ctx.fillStyle = o.cor;
        ctx.beginPath();
        ctx.ellipse(o.ox, o.oy, 4.2, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = o.faixa;
        ctx.fillRect(o.ox - 3.6, o.oy - 1, 7.2, 2);
      });
      // Cesta de vime na frente
      ctx.fillStyle = "#a37041";
      ctx.beginPath();
      ctx.moveTo(-13, 0);
      ctx.lineTo(13, 0);
      ctx.lineTo(10, 8);
      ctx.lineTo(-10, 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6e4624";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-12, 0, 24, 2.6);
      ctx.restore();
    }

    // --- CARNAVAL: serpentinas onduladas + máscaras venezianas + tamborim ---
    _desenharTopoCarnaval(ctx, x, y, w, compacto) {
      const cores = ["#ff6b9d", "#ffca57", "#4ad6b8", "#8c7aff"];
      const ondas = compacto ? 8 : 7;
      const ow = w / ondas;
      for (let i = 0; i < ondas; i++) {
        const x0 = x + i * ow;
        ctx.strokeStyle = cores[i % cores.length];
        ctx.lineWidth = compacto ? 2.6 : 3.2;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.bezierCurveTo(x0 + ow * 0.35, y + 10, x0 + ow * 0.65, y - 2, x0 + ow, y + 6);
        ctx.stroke();

        if (i % 2 === 1) {
          const mx = x0 + ow * 0.5;
          const my = y + (compacto ? 9 : 13);
          ctx.fillStyle = cores[(i + 1) % cores.length];
          ctx.beginPath();
          ctx.ellipse(mx, my, compacto ? 6.5 : 8.5, compacto ? 3.5 : 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#241926";
          ctx.fillRect(mx - 3.6, my - 1.2, 2.2, 1.5);
          ctx.fillRect(mx + 1.4, my - 1.2, 2.2, 1.5);
        }
      }
    }

    _desenharAderecoCarnaval(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      // Plumas atrás + tamborim colorido
      [["-6", "#ff6b9d", -0.4], ["0", "#ffca57", 0], ["6", "#4ad6b8", 0.4]].forEach((pl) => {
        ctx.save();
        ctx.translate(Number(pl[0]), -4);
        ctx.rotate(pl[2]);
        ctx.fillStyle = pl[1];
        ctx.beginPath();
        ctx.ellipse(0, -6, 3.8, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.fillStyle = "#8c7aff";
      arredondarRet(ctx, -10, -2, 20, 12, 3);
      ctx.fill();
      ctx.fillStyle = "#f7efe2";
      ctx.fillRect(-10, -2, 20, 3);
      ctx.restore();
    }

    // --- ANO NOVO: cordão de estrelas douradas + balde de champanhe ---
    _desenharCordaoEstrelas(ctx, x, y, w, compacto) {
      ctx.strokeStyle = "rgba(255, 226, 150, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y + (compacto ? 9 : 13), x + w, y);
      ctx.stroke();
      const n = compacto ? 16 : 14;
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const bx = x + t * w;
        const by = y + 4 * t * (1 - t) * (compacto ? 9 : 13);
        const pulse = 0.65 + 0.35 * Math.sin(this.tempo * 3.8 + i * 1.2);
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = i % 2 === 0 ? "#ffe07d" : "#f7f3eb";
        const r = compacto ? 4.2 : 5.4;
        ctx.beginPath();
        ctx.moveTo(bx, by - r);
        ctx.lineTo(bx + r * 0.35, by - r * 0.35);
        ctx.lineTo(bx + r, by);
        ctx.lineTo(bx + r * 0.35, by + r * 0.35);
        ctx.lineTo(bx, by + r);
        ctx.lineTo(bx - r * 0.35, by + r * 0.35);
        ctx.lineTo(bx - r, by);
        ctx.lineTo(bx - r * 0.35, by - r * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    _desenharDecorAnoNovo(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      // Balões dourados + balde prateado
      ctx.fillStyle = "#ffe07d";
      ctx.beginPath(); ctx.ellipse(-7, -14, 5.2, 6.8, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f2ede4";
      ctx.beginPath(); ctx.ellipse(4, -18, 5, 6.5, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-2, 0); ctx.moveTo(3, -12); ctx.lineTo(1, 0); ctx.stroke();
      ctx.fillStyle = "#cfd6df";
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(6, 10); ctx.lineTo(-6, 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e5b84b";
      ctx.fillRect(-3, -6, 3, 6.5);
      ctx.fillRect(1, -5, 2.5, 5.5);
      ctx.restore();
    }

    // --- INDEPENDÊNCIA: fitas verde/amarelo/azul + bandeira do Brasil ---
    _desenharFitasBrasil(ctx, x, y, w, compacto) {
      const faixas = [
        { cor: "#3ca35d", off: 0 },
        { cor: "#f4be55", off: compacto ? 3.5 : 4.5 },
        { cor: "#3c7ac4", off: compacto ? 7 : 9 }
      ];
      faixas.forEach((fx) => {
        ctx.strokeStyle = fx.cor;
        ctx.lineWidth = compacto ? 2.4 : 3;
        ctx.beginPath();
        ctx.moveTo(x, y + fx.off);
        ctx.quadraticCurveTo(x + w * 0.25, y + fx.off + 8, x + w * 0.5, y + fx.off);
        ctx.quadraticCurveTo(x + w * 0.75, y + fx.off + 8, x + w, y + fx.off);
        ctx.stroke();
      });
    }

    _desenharBandeiraBrasil(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      ctx.fillStyle = "#7a5434";
      ctx.fillRect(-10, -24, 2.8, 34);
      ctx.fillStyle = "#2d8f4e";
      ctx.fillRect(-7, -23, 24, 15);
      ctx.fillStyle = "#f4be55";
      ctx.beginPath();
      ctx.moveTo(5, -21); ctx.lineTo(15, -15.5); ctx.lineTo(5, -10); ctx.lineTo(-5, -15.5);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#2d5ca8";
      ctx.beginPath(); ctx.arc(5, -15.5, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(1.5, -16, 7, 1.1);
      ctx.restore();
    }

    // --- DIA DAS CRIANÇAS: cachos de balões + blocos coloridos ---
    _desenharTopoCriancas(ctx, x, y, w, compacto) {
      const cores = ["#ff7b7b", "#ffca57", "#7abaff", "#76cf7e", "#f392c1"];
      const grupos = compacto ? [0.06, 0.28, 0.50, 0.72, 0.94] : [0.08, 0.30, 0.50, 0.70, 0.92];
      grupos.forEach((f, idx) => {
        const bx = x + w * f;
        for (let b = -1; b <= 1; b++) {
          const cx = bx + b * (compacto ? 6 : 8);
          const cy = y + 6 + Math.abs(b) * 3 + Math.sin(this.tempo * 2.2 + idx + b) * 1.6;
          ctx.fillStyle = cores[(idx + b + 5) % cores.length];
          ctx.beginPath();
          ctx.ellipse(cx, cy, compacto ? 4.2 : 5.4, compacto ? 5.2 : 6.6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    _desenharBrinquedos(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      ctx.fillStyle = "#ff7b7b"; ctx.fillRect(-10, -2, 10, 10);
      ctx.fillStyle = "#7abaff"; ctx.fillRect(1, -2, 10, 10);
      ctx.fillStyle = "#ffca57"; ctx.fillRect(-4.5, -12, 10, 10);
      ctx.fillStyle = "#76cf7e";
      ctx.beginPath(); ctx.arc(0.5, -7, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // --- CONSCIÊNCIA NEGRA: faixa geométrica Kente + tambor atabaque ---
    _desenharFaixaKente(ctx, x, y, w, compacto) {
      const cores = ["#e07a3c", "#f4be55", "#3d8f58", "#2d2017"];
      const seg = compacto ? 16 : 20;
      const n = Math.floor(w / seg);
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = cores[i % cores.length];
        ctx.fillRect(x + i * seg, y, seg - 1, compacto ? 4.5 : 6);
        if (i % 5 === 2) {
          ctx.fillStyle = "#f4be55";
          ctx.beginPath();
          ctx.arc(x + i * seg + seg / 2, y + (compacto ? 10 : 13), compacto ? 3 : 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    _desenharDecorConsciencia(ctx, x, y, escala) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala, escala);
      ctx.fillStyle = "#8a522a";
      ctx.beginPath();
      ctx.moveTo(-6, -14); ctx.lineTo(6, -14); ctx.lineTo(4, 10); ctx.lineTo(-4, 10);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f4be55";
      ctx.fillRect(-6.5, -14, 13, 3.2);
      ctx.fillStyle = "#e07a3c";
      ctx.fillRect(-5, -4, 10, 3);
      ctx.restore();
    }

    _desenharDecorEvento(ctx) {
      const ev = this.evento;
      if (!ev || ev.id === "padrao") return;

      const ehPredio = this.visao === "predio";
      const faixasTopo = ehPredio
        ? [
            { x: 122, y: 76, w: 1040 },
            { x: 122, y: 276, w: 1040 },
            { x: 122, y: 476, w: 1040 },
            { x: 122, y: 676, w: 1040 }
          ]
        : [{ x: 96, y: 84, w: 1060 }];

      const pontosChao = ehPredio
        ? [[186, 208, 0.85], [184, 406, 0.85], [184, 606, 0.85], [1020, 808, 0.85]]
        : this.visao === "terreo"
          ? [[92, 598, 1.05], [1106, 598, 1.05]]
          : [[94, 336, 1.02], [1106, 336, 1.02]];

      // Bandeirinhas ficam EXCLUSIVAMENTE na Festa Junina!
      faixasTopo.forEach((f) => {
        if (ev.id === "natal") {
          this._desenharGuirlandaPiscaNatal(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "festa_junina") {
          this._desenharBandeirinhas(ctx, f.x, f.y, f.w, ev.corBandeiras, ehPredio ? 8 : 12);
        } else if (ev.id === "halloween") {
          this._desenharTopoHalloween(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "pascoa") {
          this._desenharGuirlandaPascoa(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "carnaval") {
          this._desenharTopoCarnaval(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "ano_novo") {
          this._desenharCordaoEstrelas(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "independencia") {
          this._desenharFitasBrasil(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "criancas") {
          this._desenharTopoCriancas(ctx, f.x, f.y, f.w, ehPredio);
        } else if (ev.id === "consciencia_negra") {
          this._desenharFaixaKente(ctx, f.x, f.y, f.w, ehPredio);
        }
      });

      // Itens temáticos apoiados no chão nos cantos seguros
      if (ev.id === "natal") {
        pontosChao.forEach((p) => this._desenharArvoreNatal(ctx, p[0], p[1], p[2]));
      } else if (ev.id === "halloween") {
        pontosChao.forEach((p) => this._desenharAboboraECaveira(ctx, p[0], p[1] + 6, p[2] * 1.02));
      } else if (ev.id === "pascoa") {
        pontosChao.forEach((p) => this._desenharOvosPascoa(ctx, p[0], p[1] + 6, p[2] * 1.06));
      } else if (ev.id === "festa_junina") {
        pontosChao.forEach((p) => this._desenharFogueiraJunina(ctx, p[0], p[1] + 6, p[2]));
        const lanternas = ehPredio
          ? [[245, 78], [960, 78], [245, 278], [960, 278], [245, 478], [960, 478], [245, 678], [960, 678]]
          : [[140, 98], [1060, 98]];
        lanternas.forEach((l, i) => {
          const sway = Math.sin(this.tempo * 1.8 + i) * 2;
          ctx.fillStyle = "rgba(255, 190, 90, 0.25)";
          ctx.beginPath();
          ctx.arc(l[0] + sway, l[1] + 10, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = i % 2 === 0 ? "#e5534b" : "#f4be55";
          ctx.beginPath();
          ctx.moveTo(l[0] + sway, l[1]);
          ctx.lineTo(l[0] + sway + 7, l[1] + 9);
          ctx.lineTo(l[0] + sway, l[1] + 18);
          ctx.lineTo(l[0] + sway - 7, l[1] + 9);
          ctx.closePath();
          ctx.fill();
        });
      } else if (ev.id === "carnaval") {
        pontosChao.forEach((p) => this._desenharAderecoCarnaval(ctx, p[0], p[1] + 4, p[2]));
      } else if (ev.id === "ano_novo") {
        pontosChao.forEach((p) => this._desenharDecorAnoNovo(ctx, p[0], p[1] + 4, p[2]));
      } else if (ev.id === "independencia") {
        pontosChao.forEach((p) => this._desenharBandeiraBrasil(ctx, p[0], p[1] + 4, p[2]));
      } else if (ev.id === "criancas") {
        pontosChao.forEach((p) => this._desenharBrinquedos(ctx, p[0], p[1] + 6, p[2]));
      } else if (ev.id === "consciencia_negra") {
        pontosChao.forEach((p) => this._desenharDecorConsciencia(ctx, p[0], p[1] + 6, p[2]));
      }
    }

    _desenharClimaEvento(ctx) {
      const tipo = this.evento && this.evento.particula;
      if (!tipo || this.particulasClima.length === 0) return;

      ctx.save();
      for (let i = 0; i < this.particulasClima.length; i++) {
        const pt = this.particulasClima[i];
        if (tipo === "neve") {
          ctx.globalAlpha = 0.52;
          ctx.fillStyle = "#f4f9ff";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.tam, 0, Math.PI * 2);
          ctx.fill();
        } else if (tipo === "confete" || tipo === "petalas") {
          ctx.globalAlpha = 0.65;
          ctx.fillStyle = pt.cor;
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(this.tempo * 2 + pt.fase);
          ctx.fillRect(-pt.tam / 2, -pt.tam / 2, pt.tam, pt.tam * 0.65);
          ctx.restore();
        } else if (tipo === "brasas") {
          ctx.globalAlpha = 0.45 + 0.3 * Math.sin(this.tempo * 5 + pt.fase);
          ctx.fillStyle = pt.cor;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (tipo === "fogos" || tipo === "estrelas") {
          const p = Math.max(0, pt.vida / pt.maxVida);
          ctx.globalAlpha = Math.sin(p * Math.PI) * 0.72;
          ctx.fillStyle = pt.cor;
          const r = tipo === "fogos" ? (1 - p) * 14 + 3 : 2.5;
          if (tipo === "fogos") {
            for (let k = 0; k < 6; k++) {
              const ang = (Math.PI * 2 * k) / 6;
              ctx.beginPath();
              ctx.arc(pt.x + Math.cos(ang) * r, pt.y + Math.sin(ang) * r, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (tipo === "baloes") {
          ctx.globalAlpha = 0.68;
          ctx.fillStyle = pt.cor;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.y, 7, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.45)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y + 9);
          ctx.lineTo(pt.x, pt.y + 20);
          ctx.stroke();
        } else if (tipo === "morcegos") {
          const flap = Math.sin(this.tempo * 12 + pt.fase) * 4;
          ctx.globalAlpha = 0.65;
          ctx.strokeStyle = "#120c14";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(pt.x - 9, pt.y + flap);
          ctx.quadraticCurveTo(pt.x - 4, pt.y - 4, pt.x, pt.y);
          ctx.quadraticCurveTo(pt.x + 4, pt.y - 4, pt.x + 9, pt.y + flap);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _desenharVapores(ctx) {
      this.vapores.forEach((v) => {
        const alfa = (1 - v.vida / v.maxVida) * (this.cafePreparando > 0 ? 0.52 : 0.28);
        ctx.fillStyle = "rgba(255, 245, 224, " + alfa.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(v.x, v.y, 4 + (v.vida / v.maxVida) * 5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    _desenharParticulas(ctx) {
      this.particulas.forEach((pt) => {
        const alfa = Math.max(0, pt.vida / pt.maxVida);
        ctx.save();
        ctx.globalAlpha = alfa;
        if (pt.tipo === "confete") {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillStyle = pt.cor;
          ctx.fillRect(-pt.tam / 2, -pt.tam / 2, pt.tam, pt.tam * 0.65);
        } else if (pt.tipo === "alerta") {
          ctx.font = "900 13px 'Segoe UI', system-ui, sans-serif";
          ctx.fillStyle = pt.cor;
          ctx.textAlign = "center";
          ctx.fillText("!", pt.x, pt.y);
        } else if (pt.tipo === "nota" || pt.tipo === "emoji") {
          ctx.font = "700 " + pt.tam + "px 'Segoe UI Emoji', 'Segoe UI', sans-serif";
          ctx.fillStyle = pt.cor || "#ffffff";
          ctx.textAlign = "center";
          ctx.fillText(pt.texto, pt.x, pt.y);
        } else {
          ctx.fillStyle = pt.cor;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.tam, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
    }

    destruir() {
      this.destruido = true;
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      this.canvas.removeEventListener("pointermove", this._onPointerMove);
      this.canvas.removeEventListener("pointerleave", this._onPointerLeave);
      this.canvas.removeEventListener("click", this._onClick);
    }
  }

  window.EscritorioAnimado = EscritorioAnimado;
})();
