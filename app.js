// Painel de Agentes: tempo real via SSE (com fallback rápido de 2s),
// escritório animado, inspetor interativo e modo simulação.

(function () {
  "use strict";

  const POLL_FALLBACK_MS = 2000;
  const POLL_GITHUB_MS = 3000;
  const SIMULACAO_MS = 4500;
  const MAX_FEED_ITENS = 25;

  // Suporte opcional a GitHub Pages + API remota (?api=https://... ou window.PAINEL_CONFIG.apiBase)
  const paramsUrl = new URLSearchParams(window.location.search);
  const apiBaseBruto =
    paramsUrl.get("api") ||
    (window.PAINEL_CONFIG && window.PAINEL_CONFIG.apiBase) ||
    "";
  const API_BASE = String(apiBaseBruto).trim().replace(/\/+$/, "");
  const ehGitHubPages = !API_BASE && /\.github\.io$/i.test(window.location.hostname);

  const ROTULOS_ESTADO = {
    parado: "Parado",
    trabalhando: "Trabalhando",
    esperando_aprovacao: "Esperando aprovação",
    concluido: "Concluído",
    bloqueado: "Bloqueado"
  };

  const ICONES_ESTADO = {
    parado: "☕",
    trabalhando: "⚡",
    esperando_aprovacao: "⏳",
    concluido: "✓",
    bloqueado: "🚨"
  };

  const CORES_AVATAR = {
    "estudo-roteiro": "#ffd23f",
    "geracao-flow": "#ff9f43",
    "edicao": "#f368e0",
    "analise-final": "#ff6b6b",
    "mineracao": "#1dd1a1",
    "edicao-cortes": "#3ddc84",
    "postagem": "#4da3ff",
    "registro": "#9b87f5",
    "placar": "#00d2d3",
    "clipfy-mineracao": "#5ec4ff",
    "clipfy-edicao-cortes": "#7ea6ff",
    "clipfy-postagem": "#54d6d6",
    "clipfy-registro-links": "#a792ff",
    "clipfy-placar": "#f4be55"
  };

  // Dados de reserva, usados quando status.json não pode ser lido (ex.: abrindo do disco).
  const DADOS_RESERVA = {
    agentes: [
      {
        descricao: "Estuda referências sem copiar ninguém, cria a história original e entrega o roteiro completo com gancho, falas, virada e final limpo.",
        estado: "concluido",
        funcao: "Estudo e roteiro",
        id: "estudo-roteiro",
        tarefaAtual: "Nenhuma tarefa em andamento",
        time: "frutas",
        ultimaAtualizacao: "2026-12-23T12:40:00-03:00",
        ultimoResultado: "Roteiro do episódio Caio banana e Dona Laranja entregue e aprovado para produção."
      },
      {
        descricao: "Gera as cenas no Google Flow da conta do Vitor, confere o custo em créditos antes de gerar e baixa os arquivos.",
        estado: "concluido",
        funcao: "Geração no Flow",
        id: "geracao-flow",
        tarefaAtual: "Nenhuma tarefa em andamento",
        time: "frutas",
        ultimaAtualizacao: "2026-12-23T21:55:00-03:00",
        ultimoResultado: "Cenas do Caio banana comprando e comendo banana geradas por 30 créditos, saldo em 950."
      },
      {
        descricao: "Monta o episódio, põe o texto de gancho e a legenda só de letras no meio da tela, sem barra, e fecha com o final limpo.",
        estado: "concluido",
        funcao: "Edição",
        id: "edicao",
        tarefaAtual: "Nenhuma tarefa em andamento",
        time: "frutas",
        ultimaAtualizacao: "2026-12-23T22:10:00-03:00",
        ultimoResultado: "Vídeo do Caio banana comprando e comendo banana entregue, 25 segundos, vertical."
      },
      {
        descricao: "Analisa o vídeo completo, aponta os defeitos com sinceridade e entrega capa, título, legenda, hashtags e passo a passo para postar.",
        estado: "parado",
        funcao: "Análise final e kit de postagem",
        id: "analise-final",
        tarefaAtual: "Aguardando o próximo episódio para analisar",
        time: "frutas",
        ultimaAtualizacao: "2026-12-23T14:58:00-03:00",
        ultimoResultado: "Episódio Caio banana diálogo entregue com kit de postagem, aguardando o Vitor ouvir e aprovar."
      },
      {
        descricao: "Confere a biblioteca das campanhas da Viewz, baixa o material oficial novo e avisa campanha nova, saldo baixo e prazo acabando.",
        estado: "concluido",
        funcao: "Mineração",
        id: "mineracao",
        tarefaAtual: "Rotina diária agendada para as manhãs",
        time: "viewz",
        ultimaAtualizacao: "2026-12-23T22:17:00-03:00",
        ultimoResultado: "Campanhas Get Worship e Amazon Prime aceitas e ativas, material oficial baixado."
      },
      {
        descricao: "Corta os vídeos verticais dentro das regras de cada campanha, na quantidade diária pedida, com gancho e legenda de postagem pronta.",
        estado: "esperando_aprovacao",
        funcao: "Edição de cortes",
        id: "edicao-cortes",
        tarefaAtual: "4 cortes prontos aguardando aprovação do Vitor",
        time: "viewz",
        ultimaAtualizacao: "2026-12-23T22:23:00-03:00",
        ultimoResultado: "2 cortes da Amazon Prime e 2 cortes da Get Worship entregues com legendas de postagem."
      },
      {
        descricao: "Agenda e publica o lote aprovado no Instagram fr1t0_cortes e no TikTok e YouTube pelo Chrome logado, respeitando limite e intervalo.",
        estado: "parado",
        funcao: "Postagem",
        id: "postagem",
        tarefaAtual: "Aguardando aprovação dos cortes e login do TikTok e YouTube",
        time: "viewz",
        ultimaAtualizacao: "2026-12-23T22:49:00-03:00",
        ultimoResultado: "Nenhuma postagem feita ainda."
      },
      {
        descricao: "Depois que cada post publica, submete o link na aba de clips da campanha na Viewz e confirma se foi aceito.",
        estado: "parado",
        funcao: "Registro",
        id: "registro",
        tarefaAtual: "Aguardando as primeiras postagens publicarem",
        time: "viewz",
        ultimaAtualizacao: "2026-12-23T22:49:00-03:00",
        ultimoResultado: "Nenhum link submetido ainda."
      },
      {
        descricao: "Acompanha views, saldo e prazo das campanhas e manda o resumo do dia.",
        estado: "parado",
        funcao: "Placar",
        id: "placar",
        tarefaAtual: "Rotina diária agendada para as manhãs",
        time: "viewz",
        ultimaAtualizacao: "2026-12-23T22:49:00-03:00",
        ultimoResultado: "Campanha do Ciate encerrada em 23/12 às 20h sem cortes. Get Worship e Amazon Prime ativas."
      },
      {
        descricao: "Monitora a Clipfy League (Fabio Porchat, até 16/01/2027), baixa os trechos oficiais e acompanha o fechamento diário do ranking às 20h.",
        estado: "parado",
        funcao: "Mineração de competições",
        id: "clipfy-mineracao",
        tarefaAtual: "Aguardando início da rotina de mineração (ranking fecha às 20h)",
        time: "clipfy",
        ultimaAtualizacao: "2026-12-25T14:22:00-03:00",
        ultimoResultado: "Competição ativa configurada: Fabio Porchat • Clipfy League."
      },
      {
        descricao: "Edita os cortes verticais da competição Fabio Porchat (Clipfy League) no padrão do canal, prontos para postagem antes das 20h.",
        estado: "parado",
        funcao: "Edição de cortes",
        id: "clipfy-edicao-cortes",
        tarefaAtual: "Aguardando material minerado para edição",
        time: "clipfy",
        ultimaAtualizacao: "2026-12-25T14:22:00-03:00",
        ultimoResultado: "Nenhum corte editado ainda."
      },
      {
        descricao: "Publica os cortes aprovados da Clipfy League nas redes configuradas respeitando os horários antes do fechamento diário às 20h.",
        estado: "parado",
        funcao: "Postagem",
        id: "clipfy-postagem",
        tarefaAtual: "Aguardando cortes prontos para publicação",
        time: "clipfy",
        ultimaAtualizacao: "2026-12-25T14:22:00-03:00",
        ultimoResultado: "Nenhuma postagem feita ainda."
      },
      {
        descricao: "Submete os links publicados na competição Fabio Porchat da Clipfy League antes do fechamento do ranking diário às 20h.",
        estado: "parado",
        funcao: "Registro de links",
        id: "clipfy-registro-links",
        tarefaAtual: "Aguardando links publicados para registrar",
        time: "clipfy",
        ultimaAtualizacao: "2026-12-25T14:22:00-03:00",
        ultimoResultado: "Nenhum link registrado ainda."
      },
      {
        descricao: "Acompanha o ranking diário da Clipfy League (fecha às 20h) e o desempenho dos cortes do Fabio Porchat até 16/01/2027.",
        estado: "parado",
        funcao: "Placar",
        id: "clipfy-placar",
        tarefaAtual: "Acompanhando ranking diário (fecha às 20h)",
        time: "clipfy",
        ultimaAtualizacao: "2026-12-25T14:22:00-03:00",
        ultimoResultado: "Competição Fabio Porchat ativa até 16/01/2027."
      }
    ],
    atualizadoEm: "2026-12-23T22:49:00-03:00"
  };

  // Estado em memória
  let agentesReais = [];
  let agentesSimulados = [];
  let modoSimulacao = false;
  let timerSimulacao = null;
  let passoSimulacao = 0;

  let modoConexao = "conectando"; // sse | poll | reserva
  let fonteSSE = null;
  let falhasSSE = 0;
  let timerPoll = null;
  let cargaInicialFeita = false;
  let memoriaAnterior = new Map();
  let selecionadoId = null;
  let feedItens = [];
  let bolhasCompactas = true;
  let visaoAtual = "predio"; // "predio" | "frutas" | "viewz" | "terreo"
  let timerTransicaoAndar = null;

  const som = window.SomCoffeeBreak ? new window.SomCoffeeBreak() : null;

  const escritorio = new window.EscritorioAnimado(
    document.getElementById("escritorio-canvas"),
    document.getElementById("camada-bolhas"),
    {
      somEngine: som,
      onSelectAgent: function (id) {
        selecionarAgente(id, false);
      },
      onSelectFloor: function (novaVisao) {
        mudarVisao(novaVisao);
      },
      onInteracaoTerreo: function (ev) {
        atualizarControlesTerreo();
        atualizarBadgesAndares(agentesVisiveisAtivos());
        registrarNoFeed(
          { id: "placar", funcao: ev.ator || "Coffee Break", estado: "concluido" },
          ev.mensagem,
          "concluido"
        );
      }
    }
  );

  function agentesVisiveisAtivos() {
    return modoSimulacao ? agentesSimulados : agentesReais;
  }

  function formatarData(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso || "sem registro";
    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function horaCurta() {
    return new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function ehHoje(iso) {
    const d = new Date(iso);
    const hoje = new Date();
    return d.getFullYear() === hoje.getFullYear()
      && d.getMonth() === hoje.getMonth()
      && d.getDate() === hoje.getDate();
  }

  function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto == null ? "" : String(texto);
    return div.innerHTML;
  }

  function corAvatarDe(agente) {
    return CORES_AVATAR[agente.id] || (agente.time === "clipfy" ? "#5ec4ff" : agente.time === "viewz" ? "#3ddc84" : "#ffd23f");
  }

  function iniciaisDe(agente) {
    const palavras = (agente.funcao || agente.id || "A").trim().split(/\s+/);
    if (palavras.length >= 2) {
      return (palavras[0][0] + palavras[1][0]).toUpperCase();
    }
    return palavras[0].slice(0, 2).toUpperCase();
  }

  function atualizarBadgeConexao() {
    const badge = document.getElementById("badge-conexao");
    const texto = document.getElementById("texto-conexao");
    if (modoSimulacao) {
      badge.className = "badge-conexao simulacao";
      texto.textContent = "Simulação";
      return;
    }
    if (modoConexao === "sse") {
      badge.className = "badge-conexao sse";
      texto.textContent = API_BASE ? "Tempo real • Remoto" : "Tempo real • SSE";
    } else if (modoConexao === "poll") {
      badge.className = "badge-conexao poll";
      texto.textContent = ehGitHubPages ? "GitHub • Auto 3s" : "Auto • 2s";
    } else if (modoConexao === "reserva") {
      badge.className = "badge-conexao reserva";
      texto.textContent = "Offline (reserva)";
    } else {
      badge.className = "badge-conexao conectando";
      texto.textContent = "Conectando...";
    }
  }

  function registrarNoFeed(agente, mensagem, estado) {
    feedItens.unshift({
      hora: horaCurta(),
      id: agente.id,
      nome: agente.funcao || agente.id,
      estado: estado || agente.estado,
      mensagem: mensagem
    });
    if (feedItens.length > MAX_FEED_ITENS) {
      feedItens.length = MAX_FEED_ITENS;
    }
    desenharFeed();
  }

  function desenharFeed() {
    const ul = document.getElementById("feed-atividades");
    const contador = document.getElementById("contador-feed");
    contador.textContent = String(feedItens.length);
    ul.innerHTML = "";
    if (feedItens.length === 0) {
      const li = document.createElement("li");
      li.className = "feed-vazio";
      li.textContent = "Aguardando atualizações dos agentes...";
      ul.appendChild(li);
      return;
    }
    feedItens.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "feed-item estado-" + (ROTULOS_ESTADO[item.estado] ? item.estado : "parado");
      li.innerHTML =
        '<button type="button" class="feed-btn">' +
          '<span class="feed-topo">' +
            '<span class="feed-nome">' + escapar(item.nome) + '</span>' +
            '<span class="feed-hora">' + escapar(item.hora) + '</span>' +
          '</span>' +
          '<span class="feed-msg">' + escapar(item.mensagem) + '</span>' +
        '</button>';
      li.querySelector("button").addEventListener("click", function () {
        const alvo = agentesVisiveisAtivos().find(function (a) { return a.id === item.id; });
        if (alvo && visaoAtual !== "predio" && alvo.time !== visaoAtual) {
          mudarVisao(alvo.time === "clipfy" ? "clipfy" : alvo.time === "viewz" ? "viewz" : "frutas");
        }
        selecionarAgente(item.id, true);
      });
      ul.appendChild(li);
    });
  }

  function detectarMudancas(lista, ehSimulacao) {
    if (!cargaInicialFeita) {
      memoriaAnterior.clear();
      lista.forEach(function (a) {
        memoriaAnterior.set(a.id, { estado: a.estado, tarefa: a.tarefaAtual });
      });
      cargaInicialFeita = true;
      return;
    }
    const prefixo = ehSimulacao ? "[Demo] " : "";
    lista.forEach(function (a) {
      const ant = memoriaAnterior.get(a.id);
      if (!ant) {
        registrarNoFeed(a, prefixo + "Entrou no escritório (" + (ROTULOS_ESTADO[a.estado] || a.estado) + ")", a.estado);
      } else if (ant.estado !== a.estado) {
        const de = ROTULOS_ESTADO[ant.estado] || ant.estado;
        const para = ROTULOS_ESTADO[a.estado] || a.estado;
        registrarNoFeed(a, prefixo + de + " → " + para + (a.tarefaAtual ? " • " + a.tarefaAtual : ""), a.estado);
        if (a.estado === "concluido") {
          escritorio.celebrar(a.id);
        }
      } else if (ant.tarefa !== a.tarefaAtual) {
        registrarNoFeed(a, prefixo + "Nova tarefa: " + a.tarefaAtual, a.estado);
      }
      memoriaAnterior.set(a.id, { estado: a.estado, tarefa: a.tarefaAtual });
    });
  }

  function autoSelecionarInicial(lista) {
    if (selecionadoId && lista.some(function (a) { return a.id === selecionadoId; })) {
      return;
    }
    const pref =
      lista.find(function (a) { return a.estado === "esperando_aprovacao"; }) ||
      lista.find(function (a) { return a.estado === "trabalhando"; }) ||
      lista[0];
    selecionadoId = pref ? pref.id : null;
  }

  function receberDadosReais(dados, viaReserva) {
    agentesReais = Array.isArray(dados.agentes) ? dados.agentes : [];
    document.getElementById("aviso-reserva").hidden = !viaReserva;
    document.getElementById("relogio").textContent = horaCurta();

    if (!modoSimulacao) {
      detectarMudancas(agentesReais, false);
      autoSelecionarInicial(agentesReais);
      renderizarTudo();
    }
  }

  function atualizarControlesTerreo() {
    const est = escritorio.getEstadoInterativo();
    const barra = document.getElementById("barra-coffee-break");
    barra.hidden = visaoAtual !== "terreo";

    const btnTV = document.getElementById("btn-tv-canal");
    btnTV.textContent = "📺 TV: " + est.tv.icone + " " + est.tv.nome;
    btnTV.classList.toggle("ativo", est.tv.id !== "off");

    const btnSom = document.getElementById("btn-som-estacao");
    if (est.som.tocando) {
      btnSom.textContent = est.som.icone + " Som: " + est.som.nome;
      btnSom.classList.add("ativo-som");
    } else {
      btnSom.textContent = "🔇 Som: Desligado (Ligar Lo-Fi)";
      btnSom.classList.remove("ativo-som");
    }

    const btnMudo = document.getElementById("btn-som-mudo");
    btnMudo.hidden = !est.som.tocando;
    btnMudo.textContent = est.som.mudo ? "🔇 Mutado" : "🔊 Volume";
    btnMudo.classList.toggle("ativo", est.som.tocando && !est.som.mudo);

    const btnCafe = document.getElementById("btn-cafe-passar");
    btnCafe.textContent = est.cafePreparando ? "☕ Passando café..." : "☕ Passar café fresco";
    btnCafe.classList.toggle("ativo", est.cafePreparando);

    const btnArcade = document.getElementById("btn-arcade");
    btnArcade.textContent = est.arcadeLigado ? "🕹️ Arcade: Ligado" : "🕹️ Arcade: Pausado";
    btnArcade.classList.toggle("ativo", est.arcadeLigado);

    const btnSomGlobal = document.getElementById("btn-som-global");
    if (est.som.tocando && visaoAtual !== "terreo") {
      btnSomGlobal.hidden = false;
      btnSomGlobal.textContent = est.som.mudo
        ? "🔇 " + est.som.nome + " (Ativar)"
        : "🎵 " + est.som.nome + " (Silenciar)";
    } else {
      btnSomGlobal.hidden = true;
    }
  }

  function mudarVisao(novaVisao) {
    const validas = ["predio", "frutas", "viewz", "clipfy", "terreo"];
    const alvo = validas.indexOf(novaVisao) >= 0 ? novaVisao : "predio";
    if (alvo !== visaoAtual) {
      const palco = document.querySelector(".escritorio-palco");
      palco.classList.add("trocando-andar");
      if (timerTransicaoAndar) clearTimeout(timerTransicaoAndar);
      timerTransicaoAndar = setTimeout(function () {
        palco.classList.remove("trocando-andar");
      }, 220);
    }

    visaoAtual = alvo;
    document.getElementById("filtro-time").value = alvo === "predio" ? "todos" : alvo;
    escritorio.setVisao(visaoAtual);

    const lista = agentesVisiveisAtivos();
    if (visaoAtual === "frutas" || visaoAtual === "viewz" || visaoAtual === "clipfy") {
      const selecionado = lista.find(function (a) { return a.id === selecionadoId; });
      if (!selecionado || selecionado.time !== visaoAtual) {
        const doAndar = lista.filter(function (a) { return a.time === visaoAtual; });
        const pref =
          doAndar.find(function (a) { return a.estado === "bloqueado"; }) ||
          doAndar.find(function (a) { return a.estado === "esperando_aprovacao"; }) ||
          doAndar.find(function (a) { return a.estado === "trabalhando"; }) ||
          doAndar[0];
        if (pref) selecionadoId = pref.id;
      }
    }

    document.getElementById("btn-voltar-predio").hidden = visaoAtual === "predio";
    document.getElementById("legenda-dica").textContent =
      visaoAtual === "predio"
        ? "Clique em um andar (3º, 2º, 1º ou Térreo) para entrar ou em um boneco para inspecionar"
        : visaoAtual === "terreo"
          ? "Clique na TV, no Som, na Cafeteira ou no Arcade para interagir • Esc volta ao prédio"
          : "Clique em um boneco para inspecionar • Esc volta ao prédio";

    atualizarControlesTerreo();
    renderizarTudo();
  }

  function atualizarBadgesAndares(todos) {
    ["frutas", "viewz", "clipfy"].forEach(function (time) {
      const el = document.getElementById("badge-andar-" + time);
      if (!el) return;
      const doAndar = todos.filter(function (a) {
        return a.time === time;
      });
      const bloq = doAndar.filter(function (a) { return a.estado === "bloqueado"; }).length;
      const aprov = doAndar.filter(function (a) { return a.estado === "esperando_aprovacao"; }).length;
      const trab = doAndar.filter(function (a) { return a.estado === "trabalhando"; }).length;

      el.className = "badge-andar";
      if (bloq > 0) {
        el.textContent = "🚨 " + bloq;
        el.classList.add("alerta-bloqueado");
      } else if (aprov > 0) {
        el.textContent = "⏳ " + aprov;
        el.classList.add("alerta-aprovacao");
      } else if (trab > 0) {
        el.textContent = "⚡ " + trab;
        el.classList.add("alerta-trabalhando");
      } else {
        el.textContent = String(doAndar.length);
      }
    });

    const elTerreo = document.getElementById("badge-andar-terreo");
    if (elTerreo) {
      const emPausa = todos.filter(function (a) {
        return a.estado === "parado" || a.estado === "concluido";
      }).length;
      const somEst = som ? som.getEstado() : { tocando: false, mudo: false };
      elTerreo.className = "badge-andar";
      if (somEst.tocando && !somEst.mudo) {
        elTerreo.textContent = "🎵 " + emPausa;
        elTerreo.classList.add("alerta-som");
      } else {
        elTerreo.textContent = "☕ " + emPausa;
      }
    }
  }

  function renderizarTudo() {
    const lista = agentesVisiveisAtivos();
    escritorio.setAgentes(lista);
    escritorio.selecionar(selecionadoId);
    atualizarBadgesAndares(lista);
    atualizarControlesTerreo();
    desenharCartoesEFiltros(lista);
    atualizarInspetor(lista);
    atualizarBadgeConexao();
  }

  function cartaoAgente(agente) {
    const estado = ROTULOS_ESTADO[agente.estado] ? agente.estado : "parado";
    const artigo = document.createElement("article");
    artigo.className = "cartao estado-" + estado + (agente.id === selecionadoId ? " selecionado" : "");
    artigo.setAttribute("tabindex", "0");
    artigo.setAttribute("role", "button");
    artigo.setAttribute("aria-label", "Inspecionar " + agente.funcao);
    artigo.innerHTML =
      '<div class="cartao-topo">' +
        '<div class="cartao-titulo-wrap">' +
          '<span class="cartao-avatar" style="background:' + corAvatarDe(agente) + '">' + escapar(iniciaisDe(agente)) + '</span>' +
          "<h3>" + escapar(agente.funcao) + "</h3>" +
        "</div>" +
        '<span class="selo"><span class="ponto"></span>' + ROTULOS_ESTADO[estado] + "</span>" +
      "</div>" +
      '<p class="descricao">' + escapar(agente.descricao) + "</p>" +
      '<div class="campo-box"><p class="campo"><strong>📌 Tarefa atual</strong>' + escapar(agente.tarefaAtual) + "</p></div>" +
      '<div class="campo-box"><p class="campo"><strong>✨ Último resultado</strong>' + escapar(agente.ultimoResultado) + "</p></div>" +
      '<div class="atualizacao"><span>🕒 ' + escapar(formatarData(agente.ultimaAtualizacao)) + '</span><span class="ver-no-predio">📍 Ver no prédio →</span></div>';

    const abrir = function () {
      selecionarAgente(agente.id, true);
    };
    artigo.addEventListener("click", abrir);
    artigo.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrir();
      }
    });
    return artigo;
  }

  function desenharCartoesEFiltros(lista) {
    const filtroTime = document.getElementById("filtro-time").value;
    const filtroEstado = document.getElementById("filtro-estado").value;

    // Sincroniza barra de andares
    document.querySelectorAll(".btn-andar").forEach(function (btn) {
      btn.classList.toggle("ativo", btn.getAttribute("data-visao") === visaoAtual);
    });

    // Sincroniza destaque KPI
    document.querySelectorAll("[data-kpi-estado]").forEach(function (btn) {
      const val = btn.getAttribute("data-kpi-estado");
      btn.classList.toggle("ativo", val !== "todos" && val === filtroEstado);
    });

    const escopoAndar =
      visaoAtual === "predio"
        ? lista
        : visaoAtual === "terreo"
          ? lista.filter(function (a) { return a.estado === "parado" || a.estado === "concluido"; })
          : lista.filter(function (a) {
              return a.time === visaoAtual;
            });

    const visiveis = lista.filter(function (a) {
      const okTime =
        filtroTime === "todos" ||
        (filtroTime === "terreo" ? (a.estado === "parado" || a.estado === "concluido") : a.time === filtroTime);
      const okEstado = filtroEstado === "todos" || a.estado === filtroEstado;
      return okTime && okEstado;
    });

    const temFiltroEstado = filtroEstado !== "todos";
    escritorio.setFiltroVisiveis(
      temFiltroEstado ? new Set(visiveis.map(function (a) { return a.id; })) : null
    );

    const gradeFrutas = document.getElementById("grade-frutas");
    const gradeViewz = document.getElementById("grade-viewz");
    const gradeClipfy = document.getElementById("grade-clipfy");
    gradeFrutas.innerHTML = "";
    gradeViewz.innerHTML = "";
    if (gradeClipfy) gradeClipfy.innerHTML = "";

    visiveis.forEach(function (a) {
      const destino = a.time === "clipfy" && gradeClipfy
        ? gradeClipfy
        : a.time === "viewz"
          ? gradeViewz
          : gradeFrutas;
      destino.appendChild(cartaoAgente(a));
    });

    document.getElementById("secao-frutas").hidden = gradeFrutas.children.length === 0;
    document.getElementById("secao-viewz").hidden = gradeViewz.children.length === 0;
    const secaoClipfy = document.getElementById("secao-clipfy");
    if (secaoClipfy && gradeClipfy) secaoClipfy.hidden = gradeClipfy.children.length === 0;
    document.getElementById("sem-resultado").hidden = visiveis.length !== 0;

    document.getElementById("resumo-total").textContent = escopoAndar.length;
    document.getElementById("resumo-trabalhando").textContent =
      escopoAndar.filter(function (a) { return a.estado === "trabalhando"; }).length;
    document.getElementById("resumo-aprovacao").textContent =
      escopoAndar.filter(function (a) { return a.estado === "esperando_aprovacao"; }).length;
    document.getElementById("resumo-concluidos").textContent =
      escopoAndar.filter(function (a) {
        return a.estado === "concluido" && (modoSimulacao || ehHoje(a.ultimaAtualizacao));
      }).length;
    document.getElementById("resumo-bloqueado").textContent =
      escopoAndar.filter(function (a) { return a.estado === "bloqueado"; }).length;
  }

  function atualizarInspetor(lista) {
    const vazio = document.getElementById("inspetor-vazio");
    const conteudo = document.getElementById("inspetor-conteudo");
    const agente = lista.find(function (a) { return a.id === selecionadoId; });

    if (!agente) {
      vazio.hidden = false;
      conteudo.hidden = true;
      document.getElementById("inspetor-time").textContent = "--";
      return;
    }

    vazio.hidden = true;
    conteudo.hidden = false;

    const estado = ROTULOS_ESTADO[agente.estado] ? agente.estado : "parado";
    document.getElementById("inspetor-time").textContent =
      agente.time === "clipfy" ? "Arena Clipfy" : agente.time === "viewz" ? "Cortes Viewz" : "Time das frutas";

    const avatar = document.getElementById("inspetor-avatar");
    avatar.textContent = iniciaisDe(agente);
    avatar.style.background = corAvatarDe(agente);

    document.getElementById("inspetor-nome").textContent = agente.funcao || agente.id;
    const selo = document.getElementById("inspetor-selo");
    selo.className = "selo estado-" + estado;
    document.getElementById("inspetor-selo-texto").textContent =
      (ICONES_ESTADO[estado] || "") + " " + ROTULOS_ESTADO[estado];

    document.getElementById("inspetor-descricao").textContent = agente.descricao || "";
    const btnIrAndar = document.getElementById("btn-ir-andar");
    btnIrAndar.hidden = visaoAtual !== "predio";
    btnIrAndar.textContent =
      agente.time === "clipfy"
        ? "🚪 Entrar no 1º Andar (Clipfy)"
        : agente.time === "viewz"
          ? "🚪 Entrar no 2º Andar (Viewz)"
          : "🚪 Entrar no 3º Andar (Frutas)";
    document.getElementById("btn-aprovar").hidden = estado !== "esperando_aprovacao";

    document.querySelectorAll("[data-mudar-estado]").forEach(function (btn) {
      btn.classList.toggle("ativo", btn.getAttribute("data-mudar-estado") === estado);
    });

    const inputTarefa = document.getElementById("input-tarefa");
    const inputResultado = document.getElementById("input-resultado");
    if (document.activeElement !== inputTarefa) {
      inputTarefa.value = agente.tarefaAtual || "";
    }
    if (document.activeElement !== inputResultado) {
      inputResultado.value = agente.ultimoResultado || "";
    }
    document.getElementById("inspetor-atualizacao").textContent =
      "Atualizado: " + formatarData(agente.ultimaAtualizacao);
  }

  function selecionarAgente(id, rolarAteEscritorio) {
    selecionadoId = id;
    escritorio.selecionar(id);
    escritorio.focar(id);
    const lista = agentesVisiveisAtivos();
    desenharCartoesEFiltros(lista);
    atualizarInspetor(lista);
    esconderFeedback();
    if (rolarAteEscritorio) {
      document.querySelector(".escritorio-layout").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }

  let timerFeedback = null;
  function mostrarFeedback(texto, tipo) {
    const el = document.getElementById("inspetor-feedback");
    el.textContent = texto;
    el.className = "inspetor-feedback " + (tipo || "ok");
    el.hidden = false;
    if (timerFeedback) clearTimeout(timerFeedback);
    timerFeedback = setTimeout(esconderFeedback, 4500);
  }

  function esconderFeedback() {
    document.getElementById("inspetor-feedback").hidden = true;
  }

  async function atualizarAgente(id, patch) {
    const agora = new Date().toISOString();
    if (modoSimulacao) {
      const alvo = agentesSimulados.find(function (a) { return a.id === id; });
      if (!alvo) return;
      Object.assign(alvo, patch, { ultimaAtualizacao: agora });
      detectarMudancas(agentesSimulados, true);
      renderizarTudo();
      mostrarFeedback("Atualizado na simulação (status.json real intacto).", "aviso");
      return;
    }

    try {
      const urlPatch = (API_BASE ? API_BASE + "/api/agentes/" : "api/agentes/") + encodeURIComponent(id);
      const resp = await fetch(urlPatch, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });
      if (!resp.ok) {
        if (resp.status === 404 || resp.status === 405 || resp.status === 501) {
          aplicarLocalmenteSemServidor(id, patch, agora);
          return;
        }
        const errData = await resp.json().catch(function () { return {}; });
        throw new Error(errData.erro || ("HTTP " + resp.status));
      }
      const data = await resp.json();
      if (data && data.dados) {
        receberDadosReais(data.dados, false);
      }
      mostrarFeedback("Salvo em tempo real no status.json.", "ok");
    } catch (_err) {
      aplicarLocalmenteSemServidor(id, patch, agora);
    }
  }

  function aplicarLocalmenteSemServidor(id, patch, agora) {
    const alvo = agentesReais.find(function (a) { return a.id === id; });
    if (!alvo) return;
    Object.assign(alvo, patch, { ultimaAtualizacao: agora });
    detectarMudancas(agentesReais, false);
    renderizarTudo();
    mostrarFeedback("Alterado na visualização (use python server.py para salvar no status.json).", "aviso");
  }

  // Modo simulação (não altera status.json real)
  const CENARIOS_SIMULACAO = [
    {
      id: "estudo-roteiro",
      estado: "trabalhando",
      tarefaAtual: "Criando roteiro: Abacate Detetive e o sumiço do suco",
      ultimoResultado: "Gancho forte e virada final prontos."
    },
    {
      id: "geracao-flow",
      estado: "trabalhando",
      tarefaAtual: "Gerando cenas 1 a 4 no Google Flow (40 créditos)",
      ultimoResultado: "Saldo conferido: 910 créditos."
    },
    {
      id: "edicao",
      estado: "esperando_aprovacao",
      tarefaAtual: "Episódio vertical 26s pronto para você assistir",
      ultimoResultado: "Legenda sem barra aplicada no centro."
    },
    {
      id: "analise-final",
      estado: "parado",
      tarefaAtual: "Aguardando aprovação da edição para montar kit",
      ultimoResultado: "Checklist de capa e título pronto."
    },
    {
      id: "mineracao",
      estado: "concluido",
      tarefaAtual: "Nova campanha localizada na Viewz",
      ultimoResultado: "Material oficial baixado para a pasta de hoje."
    },
    {
      id: "edicao-cortes",
      estado: "trabalhando",
      tarefaAtual: "Cortando 2 reels da Get Worship em 9:16",
      ultimoResultado: "Lote da Amazon Prime já entregue."
    },
    {
      id: "postagem",
      estado: "bloqueado",
      tarefaAtual: "Login do TikTok expirou no navegador",
      ultimoResultado: "Instagram pronto, aguardando reconexão."
    },
    {
      id: "registro",
      estado: "parado",
      tarefaAtual: "Aguardando links publicados para registrar",
      ultimoResultado: "Fila zerada."
    },
    {
      id: "placar",
      estado: "concluido",
      tarefaAtual: "Placar da manhã atualizado",
      ultimoResultado: "Get Worship +18% views nas últimas 24h."
    }
  ];

  function clonarAgentes(lista) {
    return lista.map(function (a) { return Object.assign({}, a); });
  }

  function aplicarPassoSimulacao() {
    if (!modoSimulacao) return;
    const etapas = [
      { id: "estudo-roteiro", estado: "concluido", tarefaAtual: "Roteiro do Abacate Detetive entregue!", ultimoResultado: "Aprovado para o Flow." },
      { id: "geracao-flow", estado: "esperando_aprovacao", tarefaAtual: "Prévias das cenas prontas para revisão", ultimoResultado: "Cenas 1-4 baixadas." },
      { id: "edicao", estado: "trabalhando", tarefaAtual: "Sincronizando legenda e corte final", ultimoResultado: "Áudio normalizado." },
      { id: "postagem", estado: "trabalhando", tarefaAtual: "Publicando 2 cortes no fr1t0_cortes", ultimoResultado: "Login reconectado." },
      { id: "registro", estado: "trabalhando", tarefaAtual: "Submetendo links na aba de clips da Viewz", ultimoResultado: "2 links aceitos." },
      { id: "analise-final", estado: "trabalhando", tarefaAtual: "Gerando capa, título e hashtags", ultimoResultado: "Análise de retenção pronta." },
      { id: "edicao-cortes", estado: "concluido", tarefaAtual: "4 cortes do dia concluídos!", ultimoResultado: "2 Get Worship + 2 Amazon Prime." },
      { id: "postagem", estado: "bloqueado", tarefaAtual: "Captcha detectado no envio do YouTube", ultimoResultado: "Aguardando ação manual." },
      { id: "registro", estado: "concluido", tarefaAtual: "Todos os links do lote registrados", ultimoResultado: "100% confirmados na Viewz." },
      { id: "estudo-roteiro", estado: "trabalhando", tarefaAtual: "Pesquisando novo gancho de humor", ultimoResultado: "3 ideias salvas." },
      { id: "edicao", estado: "concluido", tarefaAtual: "Episódio final exportado em 1080x1920", ultimoResultado: "Pronto para análise final." },
      { id: "analise-final", estado: "esperando_aprovacao", tarefaAtual: "Kit de postagem pronto para seu ok", ultimoResultado: "Capa e legenda revisadas." }
    ];
    const passo = etapas[passoSimulacao % etapas.length];
    passoSimulacao += 1;
    const alvo = agentesSimulados.find(function (a) { return a.id === passo.id; });
    if (alvo) {
      alvo.estado = passo.estado;
      alvo.tarefaAtual = passo.tarefaAtual;
      alvo.ultimoResultado = passo.ultimoResultado;
      alvo.ultimaAtualizacao = new Date().toISOString();
      detectarMudancas(agentesSimulados, true);
      renderizarTudo();
    }
  }

  function alternarSimulacao() {
    const btn = document.getElementById("btn-simular");
    modoSimulacao = !modoSimulacao;
    if (modoSimulacao) {
      btn.textContent = "⏹ Parar demo";
      btn.classList.add("ativo");
      agentesSimulados = clonarAgentes(agentesReais.length ? agentesReais : DADOS_RESERVA.agentes);
      passoSimulacao = 0;

      // Configura mistura animada inicial imediatamente
      CENARIOS_SIMULACAO.forEach(function (cen) {
        const alvo = agentesSimulados.find(function (a) { return a.id === cen.id; });
        if (alvo) {
          alvo.estado = cen.estado;
          alvo.tarefaAtual = cen.tarefaAtual;
          alvo.ultimoResultado = cen.ultimoResultado;
          alvo.ultimaAtualizacao = new Date().toISOString();
        }
      });

      memoriaAnterior.clear();
      agentesSimulados.forEach(function (a) {
        memoriaAnterior.set(a.id, { estado: a.estado, tarefa: a.tarefaAtual });
      });
      registrarNoFeed(
        { id: "edicao-cortes", funcao: "Simulação", estado: "trabalhando" },
        "Modo demonstração iniciado — o status.json real não é alterado.",
        "trabalhando"
      );
      renderizarTudo();
      timerSimulacao = setInterval(aplicarPassoSimulacao, SIMULACAO_MS);
    } else {
      btn.textContent = "▶ Simular";
      btn.classList.remove("ativo");
      if (timerSimulacao) {
        clearInterval(timerSimulacao);
        timerSimulacao = null;
      }
      memoriaAnterior.clear();
      agentesReais.forEach(function (a) {
        memoriaAnterior.set(a.id, { estado: a.estado, tarefa: a.tarefaAtual });
      });
      registrarNoFeed(
        { id: "placar", funcao: "Simulação", estado: "concluido" },
        "Voltou para os dados reais do status.json.",
        "concluido"
      );
      renderizarTudo();
    }
  }

  // Conexão em tempo real (SSE -> fallback poll 2s/3s -> reserva)
  async function buscarStatusHttp(manual) {
    try {
      const urlStatus = (API_BASE ? API_BASE + "/status.json" : "status.json") + "?t=" + Date.now();
      const resp = await fetch(urlStatus, { cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const dados = await resp.json();
      if (modoConexao !== "sse") {
        modoConexao = "poll";
      }
      receberDadosReais(dados, false);
      if (manual) atualizarBadgeConexao();
    } catch (_err) {
      if (agentesReais.length === 0) {
        modoConexao = "reserva";
        receberDadosReais(DADOS_RESERVA, true);
      }
      atualizarBadgeConexao();
    }
  }

  function iniciarPollingFallback() {
    if (timerPoll) return;
    modoConexao = "poll";
    atualizarBadgeConexao();
    buscarStatusHttp(false);
    timerPoll = setInterval(function () {
      if (modoConexao !== "sse") {
        buscarStatusHttp(false);
      }
    }, ehGitHubPages ? POLL_GITHUB_MS : POLL_FALLBACK_MS);
  }

  function pararPollingFallback() {
    if (timerPoll) {
      clearInterval(timerPoll);
      timerPoll = null;
    }
  }

  function conectarSSE() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      modoConexao = "reserva";
      receberDadosReais(DADOS_RESERVA, true);
      return;
    }

    // No GitHub Pages sem API remota, evita 404 desnecessário em /events
    if (ehGitHubPages || typeof window.EventSource !== "function") {
      iniciarPollingFallback();
      return;
    }

    // Carrega rapidamente via HTTP enquanto SSE abre
    buscarStatusHttp(false);

    try {
      fonteSSE = new EventSource(API_BASE ? API_BASE + "/events" : "events");
    } catch (_e) {
      iniciarPollingFallback();
      return;
    }

    fonteSSE.addEventListener("status", function (evento) {
      try {
        const dados = JSON.parse(evento.data);
        falhasSSE = 0;
        modoConexao = "sse";
        pararPollingFallback();
        receberDadosReais(dados, false);
      } catch (_err) {
        // Ignora evento malformado
      }
    });

    fonteSSE.addEventListener("open", function () {
      falhasSSE = 0;
      modoConexao = "sse";
      pararPollingFallback();
      atualizarBadgeConexao();
    });

    fonteSSE.addEventListener("error", function () {
      falhasSSE += 1;
      if (modoConexao !== "sse" && falhasSSE >= 1) {
        fonteSSE.close();
        fonteSSE = null;
        iniciarPollingFallback();
      } else if (falhasSSE >= 3) {
        fonteSSE.close();
        fonteSSE = null;
        iniciarPollingFallback();
      }
    });
  }

  // Ligação de eventos da interface
  document.getElementById("btn-atualizar").addEventListener("click", function () {
    buscarStatusHttp(true);
    if (!fonteSSE && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
      conectarSSE();
    }
  });

  document.getElementById("btn-simular").addEventListener("click", alternarSimulacao);

  document.getElementById("filtro-time").addEventListener("change", function (ev) {
    const val = ev.target.value;
    mudarVisao(val === "frutas" || val === "viewz" || val === "clipfy" || val === "terreo" ? val : "predio");
  });

  document.getElementById("filtro-estado").addEventListener("change", function () {
    renderizarTudo();
  });

  document.querySelectorAll(".btn-andar").forEach(function (btn) {
    btn.addEventListener("click", function () {
      mudarVisao(btn.getAttribute("data-visao"));
    });
  });

  document.getElementById("btn-voltar-predio").addEventListener("click", function () {
    mudarVisao("predio");
  });

  document.getElementById("btn-tv-canal").addEventListener("click", function () {
    escritorio.ciclarTV();
  });
  document.getElementById("btn-som-estacao").addEventListener("click", function () {
    escritorio.ciclarSom();
  });
  document.getElementById("btn-som-mudo").addEventListener("click", function () {
    escritorio.alternarMudoSom();
  });
  document.getElementById("btn-som-global").addEventListener("click", function () {
    escritorio.alternarMudoSom();
  });
  document.getElementById("btn-cafe-passar").addEventListener("click", function () {
    escritorio.passarCafe();
  });
  document.getElementById("btn-arcade").addEventListener("click", function () {
    escritorio.alternarArcade();
  });

  document.getElementById("btn-ir-andar").addEventListener("click", function () {
    const agente = agentesVisiveisAtivos().find(function (a) { return a.id === selecionadoId; });
    if (!agente) return;
    mudarVisao(agente.time === "clipfy" ? "clipfy" : agente.time === "viewz" ? "viewz" : "frutas");
  });

  document.addEventListener("keydown", function (ev) {
    const tag = (document.activeElement && document.activeElement.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (ev.key === "Escape") {
      mudarVisao("predio");
    } else if (ev.key === "3") {
      mudarVisao("frutas");
    } else if (ev.key === "2") {
      mudarVisao("viewz");
    } else if (ev.key === "1") {
      mudarVisao("clipfy");
    } else if (ev.key === "0" || ev.key === "t" || ev.key === "T") {
      mudarVisao("terreo");
    }
  });

  document.querySelectorAll("[data-kpi-estado]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const alvo = btn.getAttribute("data-kpi-estado");
      const sel = document.getElementById("filtro-estado");
      if (alvo === "todos") {
        sel.value = "todos";
      } else {
        sel.value = sel.value === alvo ? "todos" : alvo;
      }
      renderizarTudo();
    });
  });

  document.getElementById("btn-bolhas").addEventListener("click", function (ev) {
    bolhasCompactas = !bolhasCompactas;
    escritorio.setModoBolhas(bolhasCompactas);
    ev.currentTarget.textContent = bolhasCompactas ? "💬 Bolhas: Compactas" : "💬 Bolhas: Completas";
  });

  document.getElementById("btn-aprovar").addEventListener("click", function () {
    if (!selecionadoId) return;
    atualizarAgente(selecionadoId, {
      estado: "concluido",
      tarefaAtual: "Aprovado pelo Vitor! Pronto para a próxima etapa."
    });
  });

  document.querySelectorAll("[data-mudar-estado]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!selecionadoId) return;
      const novoEstado = btn.getAttribute("data-mudar-estado");
      atualizarAgente(selecionadoId, { estado: novoEstado });
    });
  });

  document.getElementById("form-agente").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!selecionadoId) return;
    const tarefaAtual = document.getElementById("input-tarefa").value.trim();
    const ultimoResultado = document.getElementById("input-resultado").value.trim();
    atualizarAgente(selecionadoId, {
      tarefaAtual: tarefaAtual,
      ultimoResultado: ultimoResultado
    });
  });

  escritorio.setModoBolhas(true);

  // Automação de eventos e festas do Brasil (revalida automaticamente a cada 60s)
  let modoEvento = "auto";
  function aplicarEventoSazonal(registrarLog) {
    if (!window.CalendarioEventosBR) return;
    const cal = window.CalendarioEventosBR;
    const ev = modoEvento === "auto"
      ? cal.detectarEventoAtual(new Date())
      : Object.assign({}, cal.obterPorId(modoEvento), { automatico: false });

    document.body.dataset.evento = ev.id;
    escritorio.setEvento(ev);

    const badge = document.getElementById("badge-evento");
    if (badge) {
      badge.textContent = ev.icone + " " + ev.nome + (ev.automatico ? " • Auto" : " • Prévia");
      if (ev.id === "padrao") {
        const prox = cal.proximoEvento(new Date());
        badge.title = "Próxima festa no Brasil: " + prox.evento.icone + " " + prox.evento.nome + " (" + prox.data + ")";
      } else {
        badge.title = ev.saudacao + (ev.periodo ? " (" + ev.periodo + ")" : "");
      }
    }

    // Sincroniza cor das luzinhas no topo da placa de madeira
    if (Array.isArray(ev.coresLuz) && ev.coresLuz.length > 0) {
      document.querySelectorAll(".luz-led").forEach(function (led, idx) {
        const cor = ev.coresLuz[idx % ev.coresLuz.length];
        led.style.background = cor;
        led.style.boxShadow = "0 0 8px 2px " + cor;
      });
    }

    if (registrarLog) {
      registrarNoFeed(
        { id: "placar", funcao: "Calendário BR", estado: "concluido" },
        ev.icone + " " + ev.saudacao + (ev.automatico ? " (detectado pela data de hoje)" : " (modo prévia)"),
        "concluido"
      );
    }
  }

  // Automação de estações do ano (Brasil) + ciclo dia/noite atrás das janelas
  let modoEstacao = "auto";
  let modoHorario = "auto";
  function aplicarAmbiente(registrarLog) {
    if (!window.CalendarioEventosBR || !window.CalendarioEventosBR.detectarEstacaoAtual) return;
    const cal = window.CalendarioEventosBR;
    const agora = new Date();
    const est = modoEstacao === "auto"
      ? cal.detectarEstacaoAtual(agora)
      : Object.assign({}, cal.obterEstacaoPorId(modoEstacao), { automatico: false });
    const per = modoHorario === "auto"
      ? cal.detectarPeriodoDia(agora)
      : Object.assign({}, cal.obterPeriodoPorId(modoHorario), { automatico: false });

    escritorio.setAmbiente(est, per);
    document.body.dataset.estacao = est.id;
    document.body.dataset.horario = per.id;

    const badgeAmb = document.getElementById("badge-ambiente");
    if (badgeAmb) {
      const ehAuto = modoEstacao === "auto" && modoHorario === "auto";
      badgeAmb.textContent = est.icone + " " + est.nome + " • " + per.icone + " " + per.nome + (ehAuto ? "" : " • Prévia");
      badgeAmb.title = "Estação no Brasil: " + est.nome + " (" + est.periodo + ") • Período do dia: " + per.nome;
    }

    if (registrarLog) {
      registrarNoFeed(
        { id: "placar", funcao: "Janela & Clima", estado: "concluido" },
        est.icone + " " + est.nome + " • " + per.icone + " " + per.nome + (modoEstacao === "auto" && modoHorario === "auto" ? " (automático)" : " (prévia manual)"),
        "concluido"
      );
    }
  }

  const selEvento = document.getElementById("select-evento");
  if (selEvento) {
    selEvento.addEventListener("change", function (e) {
      modoEvento = e.target.value || "auto";
      aplicarEventoSazonal(true);
    });
  }
  const selEstacao = document.getElementById("select-estacao");
  if (selEstacao) {
    selEstacao.addEventListener("change", function (e) {
      modoEstacao = e.target.value || "auto";
      aplicarAmbiente(true);
    });
  }
  const selHorario = document.getElementById("select-horario");
  if (selHorario) {
    selHorario.addEventListener("change", function (e) {
      modoHorario = e.target.value || "auto";
      aplicarAmbiente(true);
    });
  }

  aplicarEventoSazonal(false);
  aplicarAmbiente(false);
  setInterval(function () {
    if (modoEvento === "auto") aplicarEventoSazonal(false);
    if (modoEstacao === "auto" || modoHorario === "auto") aplicarAmbiente(false);
  }, 60000);

  conectarSSE();
})();
