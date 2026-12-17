# Python - Inheritance

A small geometry hierarchy: a base class with an integer validator, then `Rectangle` and `Square` subclasses.

## Learning objectives

- Inheriting from a base class
- Calling the parent constructor with `super()`
- Overriding methods (`area`, `__str__`)
- Raising `Exception` for unimplemented methods

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `base_geometry.py` | `BaseGeometry` - `area` (not implemented) and `integer_validator` |
| `1-rectangle.py` | `Rectangle(BaseGeometry)` with validated width and height |
| `2-rectangle.py` | `Rectangle` with `area` and `__str__` |
| `1-square.py` | `Square(Rectangle)` with `area` |
| `2-square.py` | `Square` with `__str__` |

---

Part of [holbertonschool-core-engineering](../) - Holberton School curriculum.
