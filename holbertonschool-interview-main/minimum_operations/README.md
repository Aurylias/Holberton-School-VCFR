# Minimum operations

A text file contains a single `H`. Only two operations are allowed: *Copy All* and *Paste*. Compute the fewest operations needed to get exactly `n` `H` characters.

## Files

| File | Description |
| --- | --- |
| `0-minoperations.py` | `minOperations(n)` |

## Approach

The answer is the sum of the prime factors of `n`: reaching a multiple `p * k` from `k` costs one copy and `p - 1` pastes, so `p` operations. The function divides `n` by each factor in turn and adds it to the total.

**Complexity:** O(sqrt(n)) in the usual case.

## Usage

```python
minOperations = __import__('0-minoperations').minOperations
print(minOperations(12))  # 7
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
