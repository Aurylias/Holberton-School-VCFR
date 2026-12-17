# C - Sorting algorithms and Big O

Implementation of classic sorting algorithms in C, on arrays and on doubly linked lists, with their time complexity. Each algorithm prints the array (or list) after every swap so the steps can be followed.

## Learning objectives

- How the main sorting algorithms work, and when to use each one
- What the Big O notation is and how to evaluate the time complexity of an algorithm
- What a stable sorting algorithm is
- Sorting a doubly linked list by swapping nodes (not values)

## Algorithms

| Algorithm | File | Data structure | Best | Average | Worst |
| --- | --- | --- | --- | --- | --- |
| Bubble sort | `0-bubble_sort.c` | Array | O(n) | O(n^2) | O(n^2) |
| Insertion sort | `1-insertion_sort_list.c` | Doubly linked list | O(n) | O(n^2) | O(n^2) |
| Selection sort | `2-selection_sort.c` | Array | O(n^2) | O(n^2) | O(n^2) |
| Quick sort (Lomuto partition) | `3-quick_sort.c` | Array | O(n log n) | O(n log n) | O(n^2) |

The `0-O` to `3-O` files hold the complexities of each algorithm (best, average, worst).

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `sort.h` | `listint_t` structure and prototypes |
| `print_array.c` | Prints an array of integers (provided) |
| `print_list.c` | Prints a list of integers (provided) |
| `0-bubble_sort.c` | `bubble_sort` |
| `1-insertion_sort_list.c` | `insertion_sort_list` |
| `2-selection_sort.c` | `selection_sort` |
| `3-quick_sort.c` | `quick_sort` (Lomuto partition scheme, last element as pivot) |
| `0-O ... 3-O` | Big O complexities |

## Usage

```bash
gcc -Wall -Wextra -Werror -pedantic -std=gnu89 3-main.c 3-quick_sort.c print_array.c -o quick
./quick
```

The `*-main.c` test files are provided by Holberton School and are not part of this repository.

## Author

- Bryce Vermorel - [@Aurylias](https://github.com/Aurylias)
