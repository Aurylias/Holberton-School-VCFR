# C - File I/O

Reading and writing files with system calls (`open`, `read`, `write`, `close`).

## Learning objectives

- File descriptors and the standard streams
- Using `open` flags and permissions
- Difference between functions and system calls

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-read_textfile.c` | `read_textfile` - reads a text file and prints it to stdout |
| `1-create_file.c` | `create_file` - creates a file (`rw-------`) and writes text to it |
| `2-append_text_to_file.c` | `append_text_to_file` - appends text at the end of a file |
| `main.h` | Prototypes |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
