// Automação de datas comemorativas e eventos culturais do Brasil.
// Calcula automaticamente feriados fixos e móveis (Páscoa e Carnaval via algoritmo Computus).

(function () {
  "use strict";

  function calcularPascoa(ano) {
    // Algoritmo gregoriano anônimo (Computus)
    const a = ano % 19;
    const b = Math.floor(ano / 100);
    const c = ano % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(ano, mes - 1, dia);
  }

  function somarDias(data, dias) {
    const d = new Date(data.getFullYear(), data.getMonth(), data.getDate());
    d.setDate(d.getDate() + dias);
    return d;
  }

  function inicioDoDia(data) {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate()).getTime();
  }

  function entreDatas(data, inicio, fim) {
    const t = inicioDoDia(data);
    return t >= inicioDoDia(inicio) && t <= inicioDoDia(fim);
  }

  function formatarDiaMes(d) {
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return dd + "/" + mm;
  }

  const EVENTOS = [
    {
      id: "padrao",
      nome: "Dia comum",
      icone: "🌿",
      saudacao: "Estúdio no clima clássico",
      coresLuz: ["#fff0c2", "#ffca6a", "#ffe49e", "#ffcf70"],
      corBandeiras: [],
      corDestaque: "#f4be55",
      particula: null
    },
    {
      id: "natal",
      nome: "Natal",
      icone: "🎄",
      saudacao: "Feliz Natal!",
      coresLuz: ["#ff6b6b", "#66d98c", "#ffca57", "#fff3d6"],
      corBandeiras: ["#d94f43", "#4c8f58", "#f4be55", "#f7ecd9"],
      corDestaque: "#ff7266",
      particula: "neve"
    },
    {
      id: "ano_novo",
      nome: "Ano Novo",
      icone: "✨",
      saudacao: "Feliz Ano Novo!",
      coresLuz: ["#fff4cf", "#ffca57", "#e8eef5", "#f4be55"],
      corBandeiras: ["#f4be55", "#f7efe2", "#d9a95c", "#cfe2f5"],
      corDestaque: "#ffe296",
      particula: "fogos"
    },
    {
      id: "carnaval",
      nome: "Carnaval",
      icone: "🎭",
      saudacao: "Clima de Carnaval!",
      coresLuz: ["#f4be55", "#66d98c", "#e87ea1", "#6dc4ff"],
      corBandeiras: ["#ff6b9d", "#ffca57", "#4ad6b8", "#8c7aff"],
      corDestaque: "#ff8ab3",
      particula: "confete"
    },
    {
      id: "pascoa",
      nome: "Páscoa",
      icone: "🐰",
      saudacao: "Feliz Páscoa!",
      coresLuz: ["#f5d0fe", "#fde68a", "#bbf7d0", "#bae6fd"],
      corBandeiras: ["#f7b5ca", "#b9e8d3", "#fbe29f", "#c9c4f7"],
      corDestaque: "#f7b5ca",
      particula: "petalas"
    },
    {
      id: "festa_junina",
      nome: "Festa Junina",
      icone: "🌽",
      saudacao: "Viva São João!",
      coresLuz: ["#ff9f43", "#ffca57", "#ff6b6b", "#66d98c"],
      corBandeiras: ["#e5534b", "#f4be55", "#3ea86b", "#4f8dd6", "#f2853d"],
      corDestaque: "#ff9f43",
      particula: "brasas"
    },
    {
      id: "independencia",
      nome: "Independência",
      icone: "🇧🇷",
      saudacao: "Semana da Pátria!",
      coresLuz: ["#54c274", "#ffca57", "#5a9ee0", "#fff2bd"],
      corBandeiras: ["#3ca35d", "#f4be55", "#3c7ac4", "#f7efe2"],
      corDestaque: "#66d98c",
      particula: "estrelas"
    },
    {
      id: "criancas",
      nome: "Dia das Crianças",
      icone: "🎈",
      saudacao: "Feliz Dia das Crianças!",
      coresLuz: ["#ff7b7b", "#ffca57", "#7abaff", "#76cf7e"],
      corBandeiras: ["#ff7b7b", "#7abaff", "#ffca57", "#76cf7e", "#f392c1"],
      corDestaque: "#7abaff",
      particula: "baloes"
    },
    {
      id: "halloween",
      nome: "Halloween",
      icone: "🎃",
      saudacao: "Noite de Halloween!",
      coresLuz: ["#ff8c38", "#b47bff", "#ffca57", "#e05a2b"],
      corBandeiras: ["#e8702a", "#4a2c6b", "#291d24", "#ffbe55"],
      corDestaque: "#ff8c38",
      particula: "morcegos"
    },
    {
      id: "consciencia_negra",
      nome: "Consciência Negra",
      icone: "✊",
      saudacao: "Dia da Consciência Negra",
      coresLuz: ["#f4be55", "#e07a3c", "#66d98c", "#ffcf70"],
      corBandeiras: ["#d9534f", "#f4be55", "#3d8f58", "#2d2017"],
      corDestaque: "#e5894f",
      particula: "estrelas"
    }
  ];

  const MAPA_EVENTOS = {};
  EVENTOS.forEach((ev) => {
    MAPA_EVENTOS[ev.id] = ev;
  });

  function obterPorId(id) {
    return MAPA_EVENTOS[id] || MAPA_EVENTOS.padrao;
  }

  function detectarEventoAtual(dataRef) {
    const hoje = dataRef ? new Date(dataRef) : new Date();
    const ano = hoje.getFullYear();
    const mes = hoje.getMonth() + 1;
    const dia = hoje.getDate();

    const pascoa = calcularPascoa(ano);
    // Carnaval (sábado antes até Quarta de Cinzas, com pré-aquecimento a partir de 5 dias antes)
    const carnavalInicio = somarDias(pascoa, -54);
    const carnavalFim = somarDias(pascoa, -45);
    const pascoaInicio = somarDias(pascoa, -10);
    const pascoaFim = somarDias(pascoa, 1);

    // 1. Natal (01/12 a 26/12)
    if (mes === 12 && dia >= 1 && dia <= 26) {
      return Object.assign({}, MAPA_EVENTOS.natal, { automatico: true, periodo: "01/12 – 26/12" });
    }
    // 2. Ano Novo (27/12 a 03/01)
    if ((mes === 12 && dia >= 27) || (mes === 1 && dia <= 3)) {
      return Object.assign({}, MAPA_EVENTOS.ano_novo, { automatico: true, periodo: "27/12 – 03/01" });
    }
    // 3. Carnaval (móvel)
    if (entreDatas(hoje, carnavalInicio, carnavalFim)) {
      return Object.assign({}, MAPA_EVENTOS.carnaval, {
        automatico: true,
        periodo: formatarDiaMes(carnavalInicio) + " – " + formatarDiaMes(carnavalFim)
      });
    }
    // 4. Páscoa (móvel)
    if (entreDatas(hoje, pascoaInicio, pascoaFim)) {
      return Object.assign({}, MAPA_EVENTOS.pascoa, {
        automatico: true,
        periodo: formatarDiaMes(pascoaInicio) + " – " + formatarDiaMes(pascoaFim)
      });
    }
    // 5. Festa Junina (mês de junho inteiro)
    if (mes === 6) {
      return Object.assign({}, MAPA_EVENTOS.festa_junina, { automatico: true, periodo: "01/06 – 30/06" });
    }
    // 6. Independência (01/09 a 08/09)
    if (mes === 9 && dia >= 1 && dia <= 8) {
      return Object.assign({}, MAPA_EVENTOS.independencia, { automatico: true, periodo: "01/09 – 08/09" });
    }
    // 7. Dia das Crianças (08/10 a 13/10)
    if (mes === 10 && dia >= 8 && dia <= 13) {
      return Object.assign({}, MAPA_EVENTOS.criancas, { automatico: true, periodo: "08/10 – 13/10" });
    }
    // 8. Halloween (20/10 a 01/11)
    if ((mes === 10 && dia >= 20) || (mes === 11 && dia === 1)) {
      return Object.assign({}, MAPA_EVENTOS.halloween, { automatico: true, periodo: "20/10 – 01/11" });
    }
    // 9. Consciência Negra (17/11 a 21/11)
    if (mes === 11 && dia >= 17 && dia <= 21) {
      return Object.assign({}, MAPA_EVENTOS.consciencia_negra, { automatico: true, periodo: "17/11 – 21/11" });
    }

    return Object.assign({}, MAPA_EVENTOS.padrao, { automatico: true, periodo: "Calendário normal" });
  }

  function proximoEvento(dataRef) {
    const hoje = dataRef ? new Date(dataRef) : new Date();
    const ano = hoje.getFullYear();
    const pascoa = calcularPascoa(ano);
    const lista = [
      { id: "carnaval", data: somarDias(pascoa, -47) },
      { id: "pascoa", data: pascoa },
      { id: "festa_junina", data: new Date(ano, 5, 24) },
      { id: "independencia", data: new Date(ano, 8, 7) },
      { id: "criancas", data: new Date(ano, 9, 12) },
      { id: "halloween", data: new Date(ano, 9, 31) },
      { id: "consciencia_negra", data: new Date(ano, 10, 20) },
      { id: "natal", data: new Date(ano, 11, 25) },
      { id: "ano_novo", data: new Date(ano + 1, 0, 1) }
    ];
    const tHoje = inicioDoDia(hoje);
    for (let i = 0; i < lista.length; i++) {
      if (inicioDoDia(lista[i].data) >= tHoje) {
        return {
          evento: MAPA_EVENTOS[lista[i].id],
          data: formatarDiaMes(lista[i].data)
        };
      }
    }
    return { evento: MAPA_EVENTOS.carnaval, data: formatarDiaMes(somarDias(calcularPascoa(ano + 1), -47)) };
  }

  // Estações do ano (Hemisfério Sul / Brasil)
  const ESTACOES = [
    {
      id: "verao",
      nome: "Verão",
      icone: "☀️",
      arvores: ["#265436", "#377548", "#4d9158"],
      destaque: "#ffd86b",
      climaJanela: "vagalumes",
      periodo: "21/12 – 20/03"
    },
    {
      id: "outono",
      nome: "Outono",
      icone: "🍂",
      arvores: ["#8f4620", "#b86728", "#d48c3b"],
      destaque: "#e89a48",
      climaJanela: "folhas",
      periodo: "21/03 – 20/06"
    },
    {
      id: "inverno",
      nome: "Inverno",
      icone: "❄️",
      arvores: ["#273d44", "#3b565e", "#516e75"],
      destaque: "#d9edf5",
      climaJanela: "neblina",
      periodo: "21/06 – 22/09"
    },
    {
      id: "primavera",
      nome: "Primavera",
      icone: "🌸",
      arvores: ["#2f6640", "#428752", "#55a162"],
      destaque: "#f7a8c9",
      climaJanela: "flores",
      periodo: "23/09 – 20/12"
    }
  ];

  const MAPA_ESTACOES = {};
  ESTACOES.forEach((es) => {
    MAPA_ESTACOES[es.id] = es;
  });

  function obterEstacaoPorId(id) {
    return MAPA_ESTACOES[id] || MAPA_ESTACOES.verao;
  }

  function detectarEstacaoAtual(dataRef) {
    const d = dataRef ? new Date(dataRef) : new Date();
    const mes = d.getMonth() + 1;
    const dia = d.getDate();

    if ((mes === 12 && dia >= 21) || mes === 1 || mes === 2 || (mes === 3 && dia <= 20)) {
      return Object.assign({}, MAPA_ESTACOES.verao, { automatico: true });
    }
    if ((mes === 3 && dia >= 21) || mes === 4 || mes === 5 || (mes === 6 && dia <= 20)) {
      return Object.assign({}, MAPA_ESTACOES.outono, { automatico: true });
    }
    if ((mes === 6 && dia >= 21) || mes === 7 || mes === 8 || (mes === 9 && dia <= 22)) {
      return Object.assign({}, MAPA_ESTACOES.inverno, { automatico: true });
    }
    return Object.assign({}, MAPA_ESTACOES.primavera, { automatico: true });
  }

  // Períodos do dia conforme o horário local
  const PERIODOS_DIA = [
    {
      id: "amanhecer",
      nome: "Amanhecer",
      icone: "🌅",
      ceu: ["#3e4b78", "#bd7a7d", "#f5b57c"],
      exterior: ["#24263b", "#453746", "#231915"],
      feixe: "rgba(255, 202, 148, 0.22)",
      ambiente: "rgba(255, 178, 120, 0.045)",
      estrelas: 0.18,
      sol: { visivel: true, xF: 0.28, yF: 0.62, cor: "#ffd58c" },
      lua: false
    },
    {
      id: "manha",
      nome: "Manhã",
      icone: "☀️",
      ceu: ["#4c93c9", "#8ecae6", "#d2eef7"],
      exterior: ["#233b4d", "#335259", "#1e1a15"],
      feixe: "rgba(255, 248, 224, 0.22)",
      ambiente: "rgba(255, 248, 226, 0.03)",
      estrelas: 0,
      sol: { visivel: true, xF: 0.30, yF: 0.26, cor: "#fff2a8" },
      lua: false
    },
    {
      id: "tarde",
      nome: "Tarde",
      icone: "🌤️",
      ceu: ["#3b7cb8", "#7fb8de", "#f0e0b9"],
      exterior: ["#24384a", "#384b49", "#1f1913"],
      feixe: "rgba(255, 232, 172, 0.20)",
      ambiente: "rgba(255, 226, 168, 0.035)",
      estrelas: 0,
      sol: { visivel: true, xF: 0.72, yF: 0.30, cor: "#ffe28a" },
      lua: false
    },
    {
      id: "entardecer",
      nome: "Entardecer",
      icone: "🌇",
      ceu: ["#2d2b5c", "#a84f64", "#f29652"],
      exterior: ["#1f1f36", "#422b36", "#1f1612"],
      feixe: "rgba(255, 168, 92, 0.24)",
      ambiente: "rgba(255, 152, 86, 0.05)",
      estrelas: 0.28,
      sol: { visivel: true, xF: 0.74, yF: 0.64, cor: "#ff9e4f" },
      lua: false
    },
    {
      id: "noite",
      nome: "Noite",
      icone: "🌙",
      ceu: ["#0b1224", "#172645", "#243854"],
      exterior: ["#0e1421", "#17202e", "#16110e"],
      feixe: "rgba(155, 195, 255, 0.11)",
      ambiente: "rgba(14, 20, 38, 0.08)",
      estrelas: 1.0,
      sol: { visivel: false },
      lua: true
    }
  ];

  const MAPA_PERIODOS = {};
  PERIODOS_DIA.forEach((pd) => {
    MAPA_PERIODOS[pd.id] = pd;
  });

  function obterPeriodoPorId(id) {
    return MAPA_PERIODOS[id] || MAPA_PERIODOS.noite;
  }

  function detectarPeriodoDia(dataRef) {
    const d = dataRef ? new Date(dataRef) : new Date();
    const min = d.getHours() * 60 + d.getMinutes();

    if (min >= 300 && min < 450) {
      return Object.assign({}, MAPA_PERIODOS.amanhecer, { automatico: true });
    }
    if (min >= 450 && min < 720) {
      return Object.assign({}, MAPA_PERIODOS.manha, { automatico: true });
    }
    if (min >= 720 && min < 1020) {
      return Object.assign({}, MAPA_PERIODOS.tarde, { automatico: true });
    }
    if (min >= 1020 && min < 1140) {
      return Object.assign({}, MAPA_PERIODOS.entardecer, { automatico: true });
    }
    return Object.assign({}, MAPA_PERIODOS.noite, { automatico: true });
  }

  window.CalendarioEventosBR = {
    EVENTOS: EVENTOS,
    ESTACOES: ESTACOES,
    PERIODOS_DIA: PERIODOS_DIA,
    calcularPascoa: calcularPascoa,
    detectarEventoAtual: detectarEventoAtual,
    obterPorId: obterPorId,
    proximoEvento: proximoEvento,
    detectarEstacaoAtual: detectarEstacaoAtual,
    obterEstacaoPorId: obterEstacaoPorId,
    detectarPeriodoDia: detectarPeriodoDia,
    obterPeriodoPorId: obterPeriodoPorId
  };
})();
