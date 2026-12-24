#!/usr/bin/env python3
"""Servidor local em tempo real para o Painel de Agentes (stdlib pura)."""

from __future__ import annotations

import hashlib
import hmac
import json
import mimetypes
import os
import queue
import sys
import tempfile
import threading
import time
from datetime import datetime
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

BASE_DIR = Path(__file__).resolve().parent
STATUS_FILE = BASE_DIR / "status.json"

VALID_STATES = {
    "parado",
    "trabalhando",
    "esperando_aprovacao",
    "concluido",
    "bloqueado",
}
ALLOWED_PATCH_KEYS = {"estado", "tarefaAtual", "ultimoResultado", "ultimaAtualizacao"}
NO_CACHE_EXTS = {".html", ".js", ".css", ".json"}
BLOCKED_NAMES = {"server.py", "README.md", "INTEGRACAO-MUSE.md", "Dockerfile", "render.yaml"}
API_TOKEN = os.environ.get("PAINEL_API_TOKEN", "").strip()

mimetypes.add_type("application/javascript; charset=utf-8", ".js")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("application/json; charset=utf-8", ".json")


def agora_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def ler_status_arquivo() -> tuple[dict | None, str | None, str | None]:
    """Lê status.json e retorna (dados, json_compacto, sha256)."""
    try:
        raw_bytes = STATUS_FILE.read_bytes()
        raw_text = raw_bytes.decode("utf-8")
        dados = json.loads(raw_text)
        if not isinstance(dados, dict) or not isinstance(dados.get("agentes"), list):
            return None, None, None
        compact = json.dumps(dados, ensure_ascii=False, separators=(",", ":"))
        digest = hashlib.sha256(compact.encode("utf-8")).hexdigest()
        return dados, compact, digest
    except (OSError, UnicodeDecodeError, json.JSONDecodeError):
        return None, None, None


def escrever_status_atomico(dados: dict) -> str:
    """Escreve status.json atomicamente (com retentativas para locks no Windows)."""
    formatted = json.dumps(dados, ensure_ascii=False, indent=2) + "\n"
    compact = json.dumps(dados, ensure_ascii=False, separators=(",", ":"))
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            newline="\n",
            dir=str(BASE_DIR),
            prefix=".status.",
            suffix=".tmp",
            delete=False,
        ) as tmp:
            tmp.write(formatted)
            tmp.flush()
            os.fsync(tmp.fileno())
            tmp_path = Path(tmp.name)

        last_err: Exception | None = None
        for attempt in range(3):
            try:
                os.replace(str(tmp_path), str(STATUS_FILE))
                tmp_path = None
                return compact
            except OSError as exc:
                last_err = exc
                if attempt < 2:
                    time.sleep(0.05)
        if last_err is not None:
            raise last_err
        return compact
    finally:
        if tmp_path is not None and tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass


class StatusWatcher:
    """Observa status.json em background e envia eventos SSE em tempo real."""

    def __init__(self, interval_s: float = 0.2) -> None:
        self.interval_s = interval_s
        self.file_lock = threading.Lock()
        self._clients_lock = threading.Lock()
        self._clients: set[queue.Queue[str]] = set()
        self._last_mtime_ns: int | None = None
        self._last_size: int | None = None
        self._last_digest: str | None = None
        self._last_compact: str | None = None
        self._stop = threading.Event()
        self._thread = threading.Thread(
            target=self._loop, name="status-watcher", daemon=True
        )
        self._refresh(broadcast=False, force=True)

    def start(self) -> None:
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()

    def subscribe(self) -> queue.Queue[str]:
        q: queue.Queue[str] = queue.Queue(maxsize=32)
        with self._clients_lock:
            self._clients.add(q)
        return q

    def unsubscribe(self, q: queue.Queue[str]) -> None:
        with self._clients_lock:
            self._clients.discard(q)

    def client_count(self) -> int:
        with self._clients_lock:
            return len(self._clients)

    def current_compact_json(self) -> str | None:
        with self._clients_lock:
            cached = self._last_compact
        if cached is not None:
            return cached
        _, compact, digest = ler_status_arquivo()
        if compact is not None:
            with self._clients_lock:
                self._last_compact = compact
                self._last_digest = digest
        return compact

    def broadcast_text(self, compact_json: str) -> None:
        digest = hashlib.sha256(compact_json.encode("utf-8")).hexdigest()
        try:
            st = STATUS_FILE.stat()
            mtime_ns, size = st.st_mtime_ns, st.st_size
        except OSError:
            mtime_ns, size = self._last_mtime_ns, self._last_size

        with self._clients_lock:
            changed = digest != self._last_digest
            self._last_mtime_ns = mtime_ns
            self._last_size = size
            self._last_digest = digest
            self._last_compact = compact_json
            clients = list(self._clients) if changed else []

        if not clients:
            return
        msg = f"event: status\ndata: {compact_json}\n\n"
        self._push_to_clients(clients, msg)

    def _push_to_clients(self, clients: list[queue.Queue[str]], msg: str) -> None:
        for q in clients:
            try:
                q.put_nowait(msg)
            except queue.Full:
                try:
                    q.get_nowait()
                except queue.Empty:
                    pass
                try:
                    q.put_nowait(msg)
                except queue.Full:
                    pass

    def _refresh(self, broadcast: bool = True, force: bool = False) -> None:
        try:
            st = STATUS_FILE.stat()
        except OSError:
            return
        if (
            not force
            and st.st_mtime_ns == self._last_mtime_ns
            and st.st_size == self._last_size
        ):
            return

        _, compact, digest = ler_status_arquivo()
        if compact is None or digest is None:
            return

        with self._clients_lock:
            changed = digest != self._last_digest
            self._last_mtime_ns = st.st_mtime_ns
            self._last_size = st.st_size
            self._last_digest = digest
            self._last_compact = compact
            clients = list(self._clients) if (broadcast and changed) else []

        if clients:
            msg = f"event: status\ndata: {compact}\n\n"
            self._push_to_clients(clients, msg)

    def _loop(self) -> None:
        while not self._stop.is_set():
            self._refresh(broadcast=True)
            time.sleep(self.interval_s)


WATCHER = StatusWatcher(interval_s=0.2)


class PainelHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs) -> None:
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format: str, *args) -> None:
        # Silencia logs repetitivos de polling/ping para manter o terminal limpo.
        text = format % args if args else format
        if "/api/health" in text or "/events" in text:
            return
        sys.stderr.write(f"[{datetime.now().strftime('%H:%M:%S')}] {text}\n")

    def _add_cors_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-API-Key")

    def _verificar_autorizacao(self) -> bool:
        if not API_TOKEN:
            return True
        auth = (self.headers.get("Authorization") or "").strip()
        api_key = (self.headers.get("X-API-Key") or "").strip()
        token_recebido = ""
        if auth.lower().startswith("bearer "):
            token_recebido = auth[7:].strip()
        elif api_key:
            token_recebido = api_key
        if token_recebido and hmac.compare_digest(token_recebido, API_TOKEN):
            return True
        self._send_json(
            HTTPStatus.UNAUTHORIZED,
            {"ok": False, "erro": "Token inválido ou ausente. Envie Authorization: Bearer <PAINEL_API_TOKEN>."},
        )
        return False

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self._add_cors_headers()
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> tuple[dict | None, str | None]:
        length_header = self.headers.get("Content-Length")
        if not length_header:
            return None, "Corpo JSON ausente."
        try:
            length = int(length_header)
        except ValueError:
            return None, "Content-Length inválido."
        if length <= 0 or length > 2 * 1024 * 1024:
            return None, "Tamanho do corpo inválido."
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None, "JSON inválido."
        if not isinstance(data, dict):
            return None, "O corpo JSON deve ser um objeto."
        return data, None

    def end_headers(self) -> None:
        parsed = urlparse(self.path)
        ext = Path(parsed.path).suffix.lower()
        if parsed.path in ("", "/") or ext in NO_CACHE_EXTS:
            self.send_header("Cache-Control", "no-store")
        self._add_cors_headers()
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(HTTPStatus.NO_CONTENT)
        self._add_cors_headers()
        self.send_header("Allow", "GET, POST, PATCH, OPTIONS")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/events":
            self._handle_sse()
            return

        if path == "/api/health":
            self._send_json(
                HTTPStatus.OK,
                {
                    "ok": True,
                    "mode": "sse",
                    "clients": WATCHER.client_count(),
                    "auth": bool(API_TOKEN),
                },
            )
            return

        if path == "/api/status":
            dados, _, _ = ler_status_arquivo()
            if dados is None:
                self._send_json(
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    {"ok": False, "erro": "Não foi possível ler status.json."},
                )
                return
            self._send_json(HTTPStatus.OK, dados)
            return

        rel = path.lstrip("/")
        if rel.startswith(".") or rel in BLOCKED_NAMES or rel.endswith(".tmp"):
            self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "erro": "Arquivo não encontrado."})
            return

        super().do_GET()

    def _handle_sse(self) -> None:
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache, no-transform")
        self.send_header("Connection", "keep-alive")
        self.send_header("X-Accel-Buffering", "no")
        self._add_cors_headers()
        self.end_headers()

        q = WATCHER.subscribe()
        try:
            initial = WATCHER.current_compact_json()
            if initial is not None:
                self.wfile.write(f"event: status\ndata: {initial}\n\n".encode("utf-8"))
                self.wfile.flush()
            else:
                self.wfile.write(b": ready\n\n")
                self.wfile.flush()

            while True:
                try:
                    msg = q.get(timeout=15.0)
                    self.wfile.write(msg.encode("utf-8"))
                except queue.Empty:
                    self.wfile.write(b": ping\n\n")
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, OSError):
            pass
        finally:
            WATCHER.unsubscribe(q)

    def do_PATCH(self) -> None:
        if not self._verificar_autorizacao():
            return
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/agentes/"):
            agent_id = unquote(parsed.path[len("/api/agentes/") :]).strip("/")
            self._handle_update_agent(agent_id)
            return
        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "erro": "Rota não encontrada."})

    def do_POST(self) -> None:
        if not self._verificar_autorizacao():
            return
        parsed = urlparse(self.path)
        if parsed.path == "/api/webhook/muse":
            self._handle_muse_webhook()
            return
        if parsed.path.startswith("/api/agentes/"):
            agent_id = unquote(parsed.path[len("/api/agentes/") :]).strip("/")
            self._handle_update_agent(agent_id)
            return
        if parsed.path == "/api/status":
            self._handle_replace_status()
            return
        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "erro": "Rota não encontrada."})

    def _aplicar_patch_agente(self, agent_id: str, patch: dict) -> tuple[dict | None, dict | None, int, str | None]:
        if "estado" in patch and patch["estado"] is not None:
            estado = str(patch["estado"]).strip()
            if estado not in VALID_STATES:
                return None, None, HTTPStatus.BAD_REQUEST, f"Estado inválido: {estado}. Use um de {sorted(VALID_STATES)}."

        with WATCHER.file_lock:
            dados, _, _ = ler_status_arquivo()
            if dados is None:
                return None, None, HTTPStatus.INTERNAL_SERVER_ERROR, "Não foi possível ler status.json."

            agentes = dados.get("agentes", [])
            alvo = None
            for item in agentes:
                if isinstance(item, dict) and item.get("id") == agent_id:
                    alvo = item
                    break

            if alvo is None:
                return None, None, HTTPStatus.NOT_FOUND, f"Agente '{agent_id}' não encontrado."

            for key in ALLOWED_PATCH_KEYS:
                if key in patch and patch[key] is not None:
                    alvo[key] = str(patch[key])

            if "ultimaAtualizacao" not in patch or not patch.get("ultimaAtualizacao"):
                alvo["ultimaAtualizacao"] = agora_iso()
            dados["atualizadoEm"] = agora_iso()

            try:
                compact = escrever_status_atomico(dados)
            except OSError as exc:
                return None, None, HTTPStatus.INTERNAL_SERVER_ERROR, f"Falha ao salvar status.json: {exc}"

        WATCHER.broadcast_text(compact)
        return alvo, dados, HTTPStatus.OK, None

    def _handle_muse_webhook(self) -> None:
        payload, err = self._read_json_body()
        if err or payload is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "erro": err or "JSON inválido."})
            return

        # Formato em lote: {"agentes": [...]}
        if isinstance(payload.get("agentes"), list):
            self._aplicar_substituicao_status(payload)
            return

        # Formato individual vindo do Muse (aceita aliases em PT/EN)
        agent_id = (
            payload.get("id")
            or payload.get("agente")
            or payload.get("agent")
            or payload.get("agentId")
            or ""
        )
        agent_id = str(agent_id).strip()
        if not agent_id:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"ok": False, "erro": "Informe 'id' (ou 'agente'/'agent') do agente, ou uma lista 'agentes'."},
            )
            return

        patch: dict = {}
        estado = payload.get("estado") if "estado" in payload else payload.get("status")
        if estado is not None:
            patch["estado"] = str(estado).strip()
        tarefa = (
            payload.get("tarefaAtual")
            if "tarefaAtual" in payload
            else payload.get("tarefa")
            if "tarefa" in payload
            else payload.get("task")
        )
        if tarefa is not None:
            patch["tarefaAtual"] = str(tarefa)
        resultado = (
            payload.get("ultimoResultado")
            if "ultimoResultado" in payload
            else payload.get("resultado")
            if "resultado" in payload
            else payload.get("result")
        )
        if resultado is not None:
            patch["ultimoResultado"] = str(resultado)
        if payload.get("ultimaAtualizacao"):
            patch["ultimaAtualizacao"] = str(payload["ultimaAtualizacao"])

        alvo, dados, status, erro = self._aplicar_patch_agente(agent_id, patch)
        if erro:
            self._send_json(status, {"ok": False, "erro": erro})
            return
        self._send_json(HTTPStatus.OK, {"ok": True, "origem": "muse", "agente": alvo, "dados": dados})

    def _handle_update_agent(self, agent_id: str) -> None:
        if not agent_id:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "erro": "ID do agente vazio."})
            return

        patch, err = self._read_json_body()
        if err or patch is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "erro": err or "JSON inválido."})
            return

        alvo, dados, status, erro = self._aplicar_patch_agente(agent_id, patch)
        if erro:
            self._send_json(status, {"ok": False, "erro": erro})
            return
        self._send_json(HTTPStatus.OK, {"ok": True, "agente": alvo, "dados": dados})

    def _aplicar_substituicao_status(self, payload: dict) -> None:
        agentes = payload.get("agentes")
        if not isinstance(agentes, list):
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"ok": False, "erro": "O campo 'agentes' precisa ser uma lista."},
            )
            return

        for idx, item in enumerate(agentes):
            if not isinstance(item, dict) or not item.get("id"):
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"ok": False, "erro": f"Agente na posição {idx} inválido ou sem 'id'."},
                )
                return
            estado = item.get("estado")
            if estado is not None and estado not in VALID_STATES:
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"ok": False, "erro": f"Estado inválido para '{item.get('id')}': {estado}."},
                )
                return

        if not payload.get("atualizadoEm"):
            payload["atualizadoEm"] = agora_iso()

        with WATCHER.file_lock:
            try:
                compact = escrever_status_atomico(payload)
            except OSError as exc:
                self._send_json(
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    {"ok": False, "erro": f"Falha ao salvar status.json: {exc}"},
                )
                return

        WATCHER.broadcast_text(compact)
        self._send_json(HTTPStatus.OK, {"ok": True, "dados": payload})

    def _handle_replace_status(self) -> None:
        payload, err = self._read_json_body()
        if err or payload is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "erro": err or "JSON inválido."})
            return
        self._aplicar_substituicao_status(payload)


def main() -> None:
    port = int(os.environ.get("PORT", "8000"))
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            sys.stderr.write(f"Porta inválida: {sys.argv[1]}\n")
            sys.exit(1)

    WATCHER.start()
    ThreadingHTTPServer.allow_reuse_address = True
    ThreadingHTTPServer.daemon_threads = True
    server = ThreadingHTTPServer(("0.0.0.0", port), PainelHandler)
    print(f"Painel de Agentes em tempo real ativo em http://localhost:{port}")
    print(f"Monitorando: {STATUS_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando servidor...")
    finally:
        WATCHER.stop()
        server.server_close()


if __name__ == "__main__":
    main()
