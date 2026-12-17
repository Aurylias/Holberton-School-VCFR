# SQL - CRUD

Create, read, update and delete operations on a `books` table: filtering, sorting, limiting and aggregating.

## Learning objectives

- `CREATE TABLE` with types and constraints
- `INSERT`, `SELECT`, `UPDATE`, `DELETE`
- Filtering with `WHERE`, `AND`, `OR`
- Sorting and limiting (`ORDER BY`, `LIMIT`)
- Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) and `GROUP BY`

## Requirements

- SQLite 3

## Files

| File | Description |
| --- | --- |
| `0-create_table.sql` | Creates the `books` table |
| `1-insert_data.sql` | Inserts sample books |
| `2-select_all.sql, 3-select_columns.sql` | Selects all rows, then some columns |
| `4-filter_*.sql` | Filters by genre, by price, with `AND` and with `OR` |
| `5-update_*.sql` | Updates by id, by condition, with `AND` |
| `6-delete_*.sql` | Deletes by id, by condition, with `AND` |
| `7-*.sql` | Sorting and limiting results |
| `8-*.sql` | Aggregates: count, total stock, average, min and max price |
| `9-*.sql` | Grouping by genre and by author |
| `10-*.sql` | Mixed exercises: cheapest available books, restocking, cleaning out-of-stock books... |

## Usage

```bash
sqlite3 books.db < 0-create_table.sql
sqlite3 books.db < 1-insert_data.sql
sqlite3 books.db < 9-count_by_genre.sql
```

---

Part of [holbertonschool-data_modeling_and_persistence](../) - Holberton School curriculum.
