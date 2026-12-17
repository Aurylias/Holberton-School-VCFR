# Python - Server-side rendering

Generating HTML on the server: simple text templating, then Flask with Jinja templates fed by JSON, CSV and SQLite data.

## Learning objectives

- Templating with placeholders
- Jinja templates, includes, loops and conditions
- Reading data from JSON, CSV and SQLite
- Query parameters (`?source=json&id=1`) and error pages

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `task_00_intro.py` | Generates one invitation file per attendee from `template.txt` |
| `task_01_jinja.py` | Flask app with `index`, `about` and `contact` pages sharing a header and footer |
| `task_02_logic.py` | Adds an `/items` page built from `items.json` with a Jinja loop |
| `task_03_files.py` | `/products` page reading `products.json` or `products.csv`, with optional `id` filter |
| `task_04_db.py` | Same, with SQLite as a third source |
| `templates/` | Jinja templates (pages, header, footer, items, products) |
| `items.json, products.json, products.csv, products.db` | Sample data (JSON, CSV and SQLite) |

## Usage

```bash
pip install flask
python3 task_03_files.py
# http://localhost:5000/products?source=csv&id=2
```

---

Part of [holbertonschool-higher_level_programming](../) - Holberton School curriculum.
