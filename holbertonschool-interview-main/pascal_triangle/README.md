# Pascal's triangle

Return a list of lists of integers representing Pascal's triangle of `n` rows (empty list if `n <= 0`).

## Files

| File | Description |
| --- | --- |
| `0-pascal_triangle.py` | `pascal_triangle(n)` |

## Approach

Each row starts and ends with `1`; every inner value is the sum of the two values above it in the previous row.

**Complexity:** O(n^2) time and space.

## Usage

```python
pascal_triangle = __import__('0-pascal_triangle').pascal_triangle
print(pascal_triangle(5))
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
