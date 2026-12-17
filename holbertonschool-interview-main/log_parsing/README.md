# Log parsing

Read HTTP access log lines from `stdin` and print statistics every 10 lines and on `Ctrl+C`: total file size and number of lines for each status code (200, 301, 400, 401, 403, 404, 405, 500).

## Files

| File | Description |
| --- | --- |
| `0-stats.py` | Reads `stdin`, aggregates and prints the statistics |

## Approach

Split each line and read the last two fields (status code and size). Malformed lines are skipped. `KeyboardInterrupt` is caught to print the final statistics before exiting.

## Usage

```bash
./0-generator.py | ./0-stats.py
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
