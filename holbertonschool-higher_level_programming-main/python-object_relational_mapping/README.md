# Python - Object-relational mapping

Querying a MySQL database from Python, first with raw SQL (MySQLdb), then with the SQLAlchemy ORM.

## Learning objectives

- Connecting to MySQL with MySQLdb
- Why string formatting in SQL leads to SQL injection, and how parameters fix it
- Mapping classes to tables with SQLAlchemy
- Querying, inserting, updating and deleting with a session
- Relationships between tables (`State` / `City`)

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `0-select_states.py` | Lists all states |
| `1-filter_states.py` | Lists states whose name starts with `N` |
| `2-my_filter_states.py` | Filters states by a name given as argument (string formatting) |
| `3-my_safe_filter_states.py` | Same, safe from SQL injection (parameterized query) |
| `4-cities_by_state.py` | Lists all cities with their state |
| `5-filter_cities.py` | Lists the cities of a given state |
| `model_state.py` | `State` model (SQLAlchemy) |
| `model_city.py` | `City` model linked to `State` |
| `7-model_state_fetch_all.py` | Lists all `State` objects |
| `8-model_state_fetch_first.py` | Prints the first `State` |
| `9-model_state_filter_a.py` | Lists states containing the letter `a` |
| `10-model_state_my_get.py` | Prints the id of a state given by name |
| `11-model_state_insert.py` | Adds the state `Louisiana` |
| `12-model_state_update_id_2.py` | Renames the state with id 2 to `New Mexico` |
| `13-model_state_delete_a.py` | Deletes states containing the letter `a` |
| `14-model_city_fetch_by_state.py` | Lists all cities with their state name |

## Usage

```bash
./3-my_safe_filter_states.py <mysql_user> <mysql_password> <database> <state_name>
```

---

Part of [holbertonschool-higher_level_programming](../) - Holberton School curriculum.
