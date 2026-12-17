# C - Memory visualization with GDB, Valgrind and AI

Analysis reports on four small C programs (stack, heap, aliasing, crash). Each program was compiled, run and inspected with `gdb` and `valgrind` **without changing the code**, then AI explanations were checked against the real output.

## Learning objectives

- Drawing stack and heap memory maps from real addresses
- Object lifetimes and pointer aliasing
- Recognising use-after-free, leaks and NULL dereferences in Valgrind output
- Checking AI explanations instead of trusting them

## Files

| File | Description |
| --- | --- |
| `analysis/memory_maps.md` | Memory maps of the four programs, with real addresses and lifetimes |
| `analysis/valgrind_analysis.md` | Valgrind (Memcheck) results: clean run, use-after-free, definite leak, invalid write |
| `analysis/crash_report.md` | Root-cause analysis of a segmentation fault (NULL pointer write) |

## Highlights

- The crash is traced back to its root cause (a `NULL` return value used without being checked), not just to the faulting line.
- Two places where the first AI explanation was **wrong** are documented and corrected using the real tool output.

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
