# C - Structures, typedef

Defining a `struct dog`, its `typedef`, and functions to create, print and free it.

## Learning objectives

- How to declare and use structures
- How to use `typedef`
- Accessing members through a pointer (`->`)
- Deep copy of string members

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `dog.h` | `struct dog` definition, `dog_t` typedef and prototypes |
| `1-init_dog.c` | `init_dog` - initializes a `struct dog` |
| `2-print_dog.c` | `print_dog` - prints a `struct dog` (handles `NULL` members) |
| `4-new_dog.c` | `new_dog` - creates a new dog with its own copies of the strings |
| `5-free_dog.c` | `free_dog` - frees a dog |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
