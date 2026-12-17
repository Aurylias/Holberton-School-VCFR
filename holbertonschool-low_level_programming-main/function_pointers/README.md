# C - Function pointers

Passing functions as parameters, and a small calculator built on a table of function pointers.

## Learning objectives

- What a function pointer is and how to declare one
- Calling a function through a pointer
- Dispatch tables (operator -> function)

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `0-print_name.c` | `print_name` - prints a name with a given function |
| `1-array_iterator.c` | `array_iterator` - applies a function to each element of an array |
| `2-int_index.c` | `int_index` - returns the first index for which a comparison function succeeds |
| `3-main.c` | Calculator entry point: `./calc num1 operator num2` |
| `3-op_functions.c` | `op_add`, `op_sub`, `op_mul`, `op_div`, `op_mod` |
| `3-get_op_func.c` | `get_op_func` - selects the right operation from the operator |
| `3-calc.h` | `op_t` structure and prototypes |
| `function_pointers.h` | Prototypes |

## Usage

```bash
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-op_functions.c 3-get_op_func.c -o calc
./calc 1 + 1   # 2
./calc 97 % 0  # Error
```

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
