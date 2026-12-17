# Design patterns

Three classic design patterns implemented in Python with type hints.

## Learning objectives

- **Factory**: create objects from a name without knowing their class
- **Observer**: notify subscribers when something happens, with topic filtering
- **Decorator**: add behaviour to an object by wrapping it
- Programming to an interface (`Protocol`, abstract base classes)

## Requirements

- Python 3.10+ (uses `set[str] | None` type hints)

## Files

| File | Description |
| --- | --- |
| `0-factory.py` | `VehicleFactory` with a registry of kinds; new kinds can be registered at runtime (`Scooter`) |
| `1-observer.py` | `NewsSubject` notifying `LogObserver`, `EmailObserver` and `SmsObserver`, each subscribed to some topics |
| `2-decorator.py` | `Coffee` wrapped by `MilkDecorator`, `SugarDecorator` and `CaramelDecorator` that add cost and description |

## Example output

```text
$ python3 2-decorator.py
Coffee + milk 60
Coffee + sugar + milk 65
Coffee + sugar + milk + caramel 80
```

## Usage

```bash
python3 1-observer.py
```

---

Part of [holbertonschool-sw_design_architecture](../) - Holberton School curriculum.
