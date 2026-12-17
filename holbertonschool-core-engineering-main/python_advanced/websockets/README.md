# Python - WebSockets

Real-time servers and clients with the `websockets` library (asyncio), from a simple echo to broadcast, plus an ASGI version with Starlette.

## Learning objectives

- Asynchronous programming with `asyncio`
- The WebSocket protocol vs HTTP
- Echo, validation, unicast and broadcast patterns
- Handling disconnections (`ConnectionClosed`)
- Serving WebSockets in an ASGI app (Starlette)

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `echo_server.py` | Echo server on `ws://127.0.0.1:8765` |
| `validation_server.py` | Echo server that answers `OK:<msg>` or `ERR:EMPTY` |
| `unicast_server.py` | Server that answers only the client that sent the message |
| `broadcast_server.py` | Server that keeps a set of clients and broadcasts every message to all of them |
| `ws_client.py` | Async client that connects, sends a message and returns the reply |
| `asgi_server.py` | Starlette app with an HTML route and a WebSocket route |

## Usage

```bash
pip install websockets starlette uvicorn
python3 broadcast_server.py   # terminal 1
python3 ws_client.py          # terminal 2
```

---

Part of [holbertonschool-core-engineering](../) - Holberton School curriculum.
