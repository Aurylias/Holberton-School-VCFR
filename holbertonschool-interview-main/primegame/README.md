# Prime game

Maria and Ben play `x` rounds. In each round, starting from the set `1..n`, players take turns choosing a prime and removing it and all its multiples. The player who cannot move loses. Determine who wins the most rounds.

## Files

| File | Description |
| --- | --- |
| `0-prime_game.py` | `isWinner(x, nums)` |

## Approach

Each round is equivalent to removing primes one at a time, so the winner only depends on how many primes are `<= n`: Maria wins if it is odd. Primes are computed once with the **sieve of Eratosthenes** up to the largest `n`, then counted for each round.

**Complexity:** O(m log log m) for the sieve, where m is the largest n.

## Usage

```python
isWinner = __import__('0-prime_game').isWinner
print(isWinner(5, [2, 5, 1, 4, 3]))  # Ben
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
