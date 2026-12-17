# C - Secure data handling

A small session store (linked list of sessions) driven by text commands. The focus is memory safety: every input buffer is copied, ownership is explicit, and nothing is freed twice or used after free.

## Learning objectives

- Deep-copying data that comes from a temporary buffer
- Safe use of `realloc` (no lost pointer on failure)
- Clear ownership rules when deleting from a container
- Checking every allocation

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`

## Files

| File | Description |
| --- | --- |
| `session.h` | `session_t` structure and prototypes |
| `session.c` | Create, update and destroy a session (copies the id and data) |
| `store.h` | `store_t` (linked list) and prototypes |
| `store.c` | Add, get, delete and destroy sessions in the store |
| `main.c` | Command interpreter: `ADD`, `GET`, `SET`, `DEL`, `CLEAR`, `EXIT` |
| `Makefile` | Builds the program with debug symbols (`-g`) |

## Usage

```bash
make
printf "ADD s1 42 hello\nGET s1\nDEL s1\nEXIT\n" | ./secure_store
valgrind --leak-check=full ./secure_store < commands.txt
```

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
