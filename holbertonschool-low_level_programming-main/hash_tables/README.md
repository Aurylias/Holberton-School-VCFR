# C - Hash tables

Implementation of a hash table with separate chaining, using the djb2 hash function.

## Learning objectives

- What a hash function is and what makes a good one
- Handling collisions with chaining
- Average and worst-case complexity of lookups

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `hash_tables.h` | `hash_node_t` and `hash_table_t` structures and prototypes |
| `0-hash_table_create.c` | `hash_table_create` - creates a hash table |
| `1-djb2.c` | `hash_djb2` - djb2 hash function |
| `2-key_index.c` | `key_index` - index of a key in the array |
| `3-hash_table_set.c` | `hash_table_set` - adds or updates an element |
| `4-hash_table_get.c` | `hash_table_get` - retrieves a value by key |
| `5-hash_table_print.c` | `hash_table_print` - prints the table |
| `6-hash_table_delete.c` | `hash_table_delete` - frees the table |

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
