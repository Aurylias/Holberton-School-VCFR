# Python - RESTful API

Consuming and building HTTP APIs: from `requests` and `http.server` to Flask, then securing a Flask API with Basic authentication and JWT.

## Learning objectives

- HTTP methods, status codes and headers
- Consuming an API with `requests`
- A raw HTTP server with `http.server`
- Building a REST API with Flask
- Basic authentication, JWT tokens and role-based access

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `task_02_requests.py` | Fetches posts from JSONPlaceholder, prints them or saves them to CSV |
| `task_03_http_server.py` | Simple API with `http.server`: `/`, `/data`, `/status`, `/info`, 404 otherwise |
| `task_04_flask.py` | Flask API: `/`, `/data`, `/status`, `/users/<username>`, `POST /add_user` |
| `task_05_basic_security.py` | Flask API with HTTP Basic auth, JWT login, `/jwt-protected` and an `/admin-only` route checked by role |

## Usage

```bash
pip install flask flask_httpauth flask_jwt_extended werkzeug requests
python3 task_05_basic_security.py
```

---

Part of [holbertonschool-higher_level_programming](../) - Holberton School curriculum.
