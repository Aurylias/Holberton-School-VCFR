# C - Hello, World

First steps in C: the four stages of compilation (preprocessing, compilation, assembly, linking) and the first programs printing to standard output.

## Learning objectives

- How the `gcc` compilation pipeline works, stage by stage
- Difference between `puts`, `printf` and `putchar`
- Size of the basic C types on a 64-bit machine (`sizeof`)

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-preprocessor` | Runs the preprocessor on `$CFILE` and saves the result in `c` |
| `1-compiler` | Compiles `$CFILE` into an object file without linking |
| `2-assembler` | Generates the assembly code of `$CFILE` |
| `3-name` | Compiles `$CFILE` into an executable named `cisfun` |
| `4-puts.c` | Prints a quote with `puts` |
| `5-printf.c` | Prints a quote with `printf` |
| `6-size.c` | Prints the size of `char`, `int`, `long int`, `long long int` and `float` |
| `main.c` | Test file used by the compilation scripts |
| `auto_git` | Personal helper script: makes the files executable and stages them for commit |

## Usage

```bash
export CFILE=main.c
./0-preprocessor && cat c
```

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
