# Python - Async functions

First steps with `asyncio`: coroutines, running them concurrently and measuring execution time.

## Learning objectives

- `async` / `await` syntax
- Running coroutines concurrently
- Creating tasks with `asyncio.create_task`
- Type annotations

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style

## Files

| File | Description |
| --- | --- |
| `0-basic_async_syntax.py` | `wait_random` - waits a random delay and returns it |
| `1-concurrent_coroutines.py` | `wait_n` - runs `wait_random` n times, returns the delays in order |
| `2-measure_runtime.py` | `measure_time` - measures the time taken by `wait_n` |
| `3-tasks.py` | `task_wait_random` - returns an `asyncio.Task` |
| `4-tasks.py` | `task_wait_n` - same as `wait_n` with tasks |

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.
