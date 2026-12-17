# Lockboxes

Given `n` locked boxes where each box contains keys to other boxes, determine whether every box can be opened. Box 0 is unlocked.

## Files

| File | Description |
| --- | --- |
| `0-lockboxes.py` | `canUnlockAll(boxes)` |

## Approach

Graph traversal: keep a stack of keys found so far and a set of opened boxes. Each new key opens a box, whose keys are added to the stack. All boxes can be opened if the set ends up the size of the list.

**Complexity:** O(n + k) where k is the total number of keys.

## Usage

```python
canUnlockAll = __import__('0-lockboxes').canUnlockAll
print(canUnlockAll([[1], [2], [3], []]))  # True
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
