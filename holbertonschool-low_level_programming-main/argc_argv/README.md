# C - argc, argv

Using command-line arguments in C programs.

## Learning objectives

- How to use `argc` and `argv`
- Converting arguments with `atoi`
- Silencing unused-variable warnings with `(void)`

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-whatsmyname.c` | Prints the name of the program |
| `1-args.c` | Prints the number of arguments passed |
| `2-args.c` | Prints every argument, one per line |
| `3-mul.c` | Multiplies two numbers (`Error` if not exactly two) |
| `4-add.c` | Adds positive numbers (`Error` on non-digit input) |
| `main.h` | Prototypes |

## Usage

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 4-add.c -o add
./add 1 10 100   # 111
```

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
