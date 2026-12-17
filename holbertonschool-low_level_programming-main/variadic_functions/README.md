# C - Variadic functions

Functions that take a variable number of arguments using `<stdarg.h>`.

## Learning objectives

- How to use `va_start`, `va_arg` and `va_end`
- Using `const` for read-only parameters
- Dispatching on a format string (`print_all`)

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-sum_them_all.c` | `sum_them_all` - sum of all its parameters |
| `1-print_numbers.c` | `print_numbers` - prints numbers with a separator |
| `2-print_strings.c` | `print_strings` - prints strings with a separator (`(nil)` for `NULL`) |
| `3-print_all.c` | `print_all` - prints anything according to a format (`c`, `i`, `f`, `s`) |
| `variadic_functions.h` | Prototypes |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
