# Painel de Agentes • Escritório ao Vivo

Painel web animado e em tempo real em formato de **prédio de 3 andares** para acompanhar os agentes de IA do canal dark (2º Andar • time das frutas), dos cortes da Viewz Brazil (1º Andar • time dos cortes Viewz) e a sala compartilhada de **Coffee Break no Térreo**.

### Navegação por andares

- **🏢 Visão do Prédio** (padrão): fachada em corte com **2º Andar (Estúdio Frutas)**, **1º Andar (Central Viewz)**, **Térreo (Coffee Break compartilhado)**, elevador panorâmico de 3 paradas à esquerda e contadores ao vivo por andar.
- **Térreo • ☕ Coffee Break compartilhado** (atalho `0` ou `T`): sala de pausa onde os agentes `parado` e `concluido` das duas equipes convivem juntos, com objetos interativos clicáveis direto no cenário ou na barra abaixo:
  - **📺 Smart TV**: troca entre canais animados (*Lo-Fi Chill*, *Caio Banana*, *Cortes Viewz*, *Placar ao Vivo* e *Desligada*).
  - **🔊 Sistema de som (Web Audio)**: toca **Lo-Fi Café** (além de *Synthwave Dark* e *Jazz Suave*) sintetizado direto no navegador, com equalizador e caixas de som pulsando no ritmo.
  - **☕ Bar de café**: passa café fresco com vapor animado e faz um agente caminhar até a bancada.
  - **🕹️ Arcade retrô**: liga/pausa o fliperama na sala de descanso.
- **Clique em qualquer andar** (ou use os botões no topo, ou as teclas `2`, `1`, `0`/`T` e `Esc`) para entrar ou voltar à fachada do prédio.

Feito com HTML, CSS, JavaScript e Python (biblioteca padrão), sem framework e sem dependência externa.

## Arquivos

- `seasons.js`: automação do calendário de festas do Brasil (fixas e móveis via *Computus*), estações do ano no Hemisfério Sul e ciclo dia/noite em tempo real para a paisagem atrás das janelas.
- `sound.js`: motor de áudio Web Audio API (Lo-Fi Café, Synthwave Dark, Jazz Suave e efeitos suaves de interação) sem dependências externas.
- `server.py`: servidor local/online em tempo real (SSE) com CORS, autenticação opcional via `PAINEL_API_TOKEN` e webhook `POST /api/webhook/muse`.
- `INTEGRACAO-MUSE.md`: guia completo para hospedar no GitHub Pages ou em nuvem (Render/Railway/Fly.io via `Dockerfile` e `render.yaml`) e conectar a IA do Muse.
- `index.html`: estrutura do escritório animado, resumo clicável, filtros, inspetor lateral, feed ao vivo e cartões detalhados.
- `office.js`: renderização HiDPI do escritório virtual em `<canvas>` com bonecos animados, rotas pelos corredores, partículas e bolhas HTML nítidas.
- `app.js`: conexão SSE com fallback automático de 2s para `status.json`, edição interativa, feed ao vivo e modo simulação.
- `styles.css`: visual de estúdio escuro, responsivo e com brilho/animação por estado.
- `status.json`: os dados reais dos agentes.

## Como rodar em tempo real (recomendado)

1. Abra o terminal na pasta do painel.
2. Rode: `python server.py`
3. Abra no navegador: `http://localhost:8000`

Com o `server.py`, qualquer mudança salva no `status.json` aparece na hora no escritório (via Server-Sent Events, sem esperar recarregar). Além disso, clicar em um boneco ou bolha permite mudar o estado, aprovar cortes ou editar a tarefa e salvar direto no `status.json`.

> Também continua funcionando com `python -m http.server 8000` ou no GitHub Pages — nesses casos, o painel entra automaticamente em polling rápido de **2 segundos** (somente leitura do `status.json`, sem gravação direta pelo navegador).

## Como atualizar um agente via API (tempo real)

Com o `server.py` rodando, seus agentes de IA ou scripts podem atualizar o estado instantaneamente com uma chamada HTTP:

```bash
curl -X PATCH http://localhost:8000/api/agentes/edicao-cortes \
  -H "Content-Type: application/json" \
  -d '{"estado":"trabalhando","tarefaAtual":"Editando 2 cortes da Get Worship"}'
```

No PowerShell:

```powershell
Invoke-RestMethod -Method Patch `
  -Uri "http://localhost:8000/api/agentes/edicao-cortes" `
  -ContentType "application/json" `
  -Body '{"estado":"trabalhando","tarefaAtual":"Editando 2 cortes da Get Worship"}'
```

Estados válidos: `parado`, `trabalhando`, `esperando_aprovacao`, `concluido`, `bloqueado`.

Também é possível enviar o arquivo completo em `POST /api/status` (com a lista `agentes`) ou editar o `status.json` direto no disco — o servidor detecta e empurra a mudança automaticamente para o navegador.

## Modo simulação

Clique em **▶ Simular atividade** no topo para ver os bonecos caminhando entre o Estúdio Frutas, a Central Viewz, o Lounge & Café e a Mesa de Aprovação com trocas de tarefa, alertas e confete. A simulação usa uma cópia em memória e **não altera** o `status.json` real.
