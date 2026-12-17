# C - Introduction to debugging

Small programs used to practise debugging: reading code, adding prints, and stepping through loops to find off-by-one and logic errors.

## Learning objectives

- Reading code to predict its output
- Tracing loop bounds and accumulators
- Isolating a bug in a small function

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`

## Files

| File | Description |
| --- | --- |
| `multiplication_table.c` | Prints an n x n multiplication table |
| `row_sums.c` | Computes the sum of each row of a table, and the total |
| `sum_to_n.c` | Sum of the integers from 0 to n |

## Usage

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 -g sum_to_n.c -o sum_to_n
gdb ./sum_to_n
```

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
