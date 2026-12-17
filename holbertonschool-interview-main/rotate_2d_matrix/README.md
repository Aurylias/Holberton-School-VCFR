# Rotate 2D matrix

Rotate an `n x n` matrix 90 degrees clockwise **in place**.

## Files

| File | Description |
| --- | --- |
| `0-rotate_2d_matrix.py` | `rotate_2d_matrix(matrix)` |

## Approach

Transpose the matrix (swap `matrix[i][j]` and `matrix[j][i]`), then reverse each row. No extra matrix is allocated.

**Complexity:** O(n^2) time, O(1) extra space.

## Usage

```python
rotate_2d_matrix = __import__('0-rotate_2d_matrix').rotate_2d_matrix
m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rotate_2d_matrix(m)  # [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
