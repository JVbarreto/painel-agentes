# Hospedagem no GitHub & Integração com a IA do Muse

Este painel já está preparado para rodar online **de duas formas** — escolha a que fizer mais sentido para você:

| Modo | Custo | Tempo de atualização | Melhor para |
| --- | --- | --- | --- |
| **Opção 1 — GitHub Pages + Actions** | Grátis | ~20 a 40s (commit automático no `status.json`) | Acompanhar o painel online sem manter servidor ligado |
| **Opção 2 — API + SSE online (Render / Railway / Fly.io)** | Plano free ou baixo | **Instantâneo (< 1s)** via Server-Sent Events | Ver os bonecos andando na hora em que o Muse age |

---

## IDs dos 9 agentes e estados válidos

| Time / Andar | `id` | Função |
| --- | --- | --- |
| 2º Andar • Frutas | `estudo-roteiro` | Estudo e roteiro |
| 2º Andar • Frutas | `geracao-flow` | Geração no Flow |
| 2º Andar • Frutas | `edicao` | Edição |
| 2º Andar • Frutas | `analise-final` | Análise final e kit de postagem |
| 1º Andar • Viewz | `mineracao` | Mineração |
| 1º Andar • Viewz | `edicao-cortes` | Edição de cortes |
| 1º Andar • Viewz | `postagem` | Postagem |
| 1º Andar • Viewz | `registro` | Registro |
| 1º Andar • Viewz | `placar` | Placar |

Estados válidos (`estado`): `parado`, `trabalhando`, `esperando_aprovacao`, `concluido`, `bloqueado`.

---

## Opção 1: 100% Grátis no GitHub Pages

1. O repositório já está criado em `https://github.com/JVbarreto/painel-agentes`.
2. **GitHub Pages** está configurado via **GitHub Actions**:
   - O workflow [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) publica o painel automaticamente em `https://jvbarreto.github.io/painel-agentes/`.
   - O frontend (`app.js`) detecta `*.github.io` e entra automaticamente em modo **GitHub • Auto 3s** (sem gerar erros 404 de `/events`).
3. Em **Settings → Actions → General → Workflow permissions**, as permissões **Read and write permissions** permitem que o workflow atualize o `status.json`.
4. Gere um **Personal Access Token** (fine-grained) com permissão `Contents: Read and write` somente para `JVbarreto/painel-agentes`.
5. Sempre que o **Muse** iniciar, concluir ou pausar uma etapa, ele envia:

```bash
curl -X POST https://api.github.com/repos/JVbarreto/painel-agentes/dispatches \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer <GITHUB_TOKEN>" \
  -d '{
    "event_type": "muse-update",
    "client_payload": {
      "id": "edicao-cortes",
      "estado": "trabalhando",
      "tarefaAtual": "Cortando 2 reels da Get Worship",
      "ultimoResultado": "Prévias em andamento"
    }
  }'
```

O workflow [.github/workflows/muse-update.yml](.github/workflows/muse-update.yml) valida o payload, atualiza o `status.json` com horário `-03:00`, faz o commit e dispara a republicação automática do site.

---

## Opção 2: Tempo Real Instantâneo (< 1s) via SSE Online

O mesmo repositório já inclui [Dockerfile](Dockerfile) e [render.yaml](render.yaml):

1. Suba o projeto no GitHub e conecte o repositório no **Render**, **Railway** ou **Fly.io** (ele detecta o `Dockerfile` automaticamente).
2. Configure a variável de ambiente **`PAINEL_API_TOKEN`** com uma senha/chave secreta forte.
   - Sem `PAINEL_API_TOKEN`, o servidor aceita requisições locais normalmente (modo desenvolvimento).
   - Com `PAINEL_API_TOKEN`, todas as rotas de escrita (`POST` e `PATCH`) exigem `Authorization: Bearer <PAINEL_API_TOKEN>` ou `X-API-Key: <PAINEL_API_TOKEN>`.
3. O site fica online em `https://<SUA-URL>/` com **SSE instantâneo**, CORS liberado e edição pelo próprio navegador.
   - Você também pode manter o visual no GitHub Pages e apontá-lo para a API remota abrindo:
     `https://jvbarreto.github.io/painel-agentes/?api=https://<SUA-URL>`

### Endpoint Webhook pronto para o Muse

`POST https://<SUA-URL>/api/webhook/muse` (aceita nomes em português ou inglês: `id`/`agente`/`agent`, `estado`/`status`, `tarefaAtual`/`tarefa`/`task`, `ultimoResultado`/`resultado`/`result`, ou `agentes` completo):

#### cURL
```bash
curl -X POST https://<SUA-URL>/api/webhook/muse \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <PAINEL_API_TOKEN>" \
  -d '{
    "id": "geracao-flow",
    "estado": "trabalhando",
    "tarefaAtual": "Gerando cena 3 do Caio Banana",
    "ultimoResultado": "2 cenas prontas"
  }'
```

#### PowerShell
```powershell
Invoke-RestMethod -Method Post `
  -Uri "https://<SUA-URL>/api/webhook/muse" `
  -Headers @{ Authorization = "Bearer <PAINEL_API_TOKEN>" } `
  -ContentType "application/json" `
  -Body '{"id":"geracao-flow","estado":"concluido","tarefaAtual":"Cenas baixadas","ultimoResultado":"Saldo em 920 créditos"}'
```

#### Python (dentro do pipeline do Muse)
```python
import requests

requests.post(
    "https://<SUA-URL>/api/webhook/muse",
    headers={"Authorization": "Bearer <PAINEL_API_TOKEN>"},
    json={
        "id": "mineracao",
        "estado": "trabalhando",
        "tarefaAtual": "Verificando campanhas novas na Viewz",
    },
    timeout=10,
)
```

> **Dica de segurança:** nunca salve `PAINEL_API_TOKEN` nem `<GITHUB_TOKEN>` dentro do código público do repositório — guarde sempre nas variáveis de ambiente do servidor ou no painel do Muse.
