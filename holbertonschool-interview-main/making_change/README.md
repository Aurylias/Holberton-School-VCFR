# Making change

Given coins of different values, find the fewest coins needed to reach a given total (`-1` if impossible, `0` if total <= 0).

## Files

| File | Description |
| --- | --- |
| `0-making_change.py` | `makeChange(coins, total)` |

## Approach

Bottom-up dynamic programming: `dp[a]` is the fewest coins for amount `a`, computed from `dp[a - coin] + 1` for every coin. Coins are sorted so the inner loop can stop early.

**Complexity:** O(total x number of coins) time, O(total) space.

## Usage

```python
makeChange = __import__('0-making_change').makeChange
print(makeChange([1, 2, 25], 37))  # 7
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
