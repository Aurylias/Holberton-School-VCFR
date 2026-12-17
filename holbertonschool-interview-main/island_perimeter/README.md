# Island perimeter

Given a grid where `1` is land and `0` is water, return the perimeter of the single island (no lakes).

## Files

| File | Description |
| --- | --- |
| `0-island_perimeter.py` | `island_perimeter(grid)` |

## Approach

Each land cell adds 4 sides, minus 2 for each neighbour that is also land (counting only the cell above and the cell on the left to avoid counting twice).

**Complexity:** O(rows x columns).

## Usage

```python
island_perimeter = __import__('0-island_perimeter').island_perimeter
grid = [[0, 0, 0], [0, 1, 0], [0, 1, 1]]
print(island_perimeter(grid))  # 8
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
