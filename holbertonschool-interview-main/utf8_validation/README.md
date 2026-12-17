# UTF-8 validation

Determine whether a list of integers (each representing one byte) is a valid UTF-8 encoding.

## Files

| File | Description |
| --- | --- |
| `0-validate_utf8.py` | `validUTF8(data)` |

## Approach

Bit manipulation: only the 8 least significant bits of each integer are used. The leading bits of a start byte give the length of the character (1 to 4 bytes); each following byte must start with `10`.

**Complexity:** O(n) time, O(1) space.

## Usage

```python
validUTF8 = __import__('0-validate_utf8').validUTF8
print(validUTF8([229, 65, 127, 256]))  # False
```

---

Part of [holbertonschool-interview](../) - Holberton School curriculum.
