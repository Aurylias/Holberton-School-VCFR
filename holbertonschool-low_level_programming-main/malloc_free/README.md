# C - malloc, free

Dynamic memory allocation on the heap: creating strings and 2D arrays, and releasing them.

## Learning objectives

- Difference between automatic (stack) and dynamic (heap) allocation
- How to use `malloc` and `free`
- Checking for allocation failures
- Finding leaks with Valgrind

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-create_array.c` | `create_array` - creates an array of chars filled with a value |
| `1-strdup.c` | `_strdup` - duplicates a string in newly allocated memory |
| `2-str_concat.c` | `str_concat` - concatenates two strings in new memory |
| `3-alloc_grid.c` | `alloc_grid` - allocates a 2D grid of integers |
| `4-free_grid.c` | `free_grid` - frees a 2D grid |
| `101-strtow.c` | `strtow` - splits a string into words |
| `main.h` | Prototypes |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
