# Python - Abstract classes, interfaces and mixins

Abstract base classes, duck typing, multiple inheritance, mixins and extending built-in types.

## Learning objectives

- Abstract classes with `abc.ABC` and `@abstractmethod`
- Duck typing
- Multiple inheritance and the method resolution order (MRO)
- Mixins
- Subclassing a built-in type (`list`)

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `animals.py` | Abstract `Animal` with `Dog` and `Cat` implementing `sound` |
| `shapes.py` | Abstract `Shape` with `Circle` and `Rectangle`, and a duck-typed `shape_info` |
| `verboselist.py` | `VerboseList` - a `list` that prints a message on `append`, `extend`, `remove` and `pop` |
| `flyingfish.py` | `FlyingFish` inheriting from both `Fish` and `Bird` |
| `dragon.py` | `Dragon` built from `SwimMixin` and `FlyMixin` |

---

Part of [holbertonschool-core-engineering](../) - Holberton School curriculum.
