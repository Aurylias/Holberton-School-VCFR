# C - More malloc, free

More dynamic allocation: a checked `malloc`, `calloc` re-implementation and array ranges.

## Learning objectives

- Using `exit` on allocation failure
- How `calloc` differs from `malloc`

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-malloc_checked.c` | `malloc_checked` - allocates memory or exits with status 98 |
| `1-string_nconcat.c` | `string_nconcat` - concatenates two strings, n bytes of the second |
| `2-calloc.c` | `_calloc` - allocates a zeroed array |
| `3-array_range.c` | `array_range` - creates an array of integers from min to max |
| `main.h` | Prototypes |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
