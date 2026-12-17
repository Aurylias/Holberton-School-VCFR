# N queens

Print every way to place `N` non-attacking queens on an `N x N` chessboard (N >= 4).

## Files

| File | Description |
| --- | --- |
| `0-nqueens.py` | Validates the argument and prints every solution |

## Approach

Backtracking: place one queen per row, check that the column and both diagonals are free, recurse to the next row, and undo the choice when stuck.

## Usage

```bash
./0-nqueens.py 4
# [[0, 1], [1, 3], [2, 0], [3, 2]]
# [[0, 2], [1, 0], [2, 3], [3, 1]]
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
