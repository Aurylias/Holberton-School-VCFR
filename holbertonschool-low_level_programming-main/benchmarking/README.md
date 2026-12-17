# C - Benchmarking and green efficiency

Measuring the CPU time of C programs with `clock()` and linking performance to energy consumption.

## Learning objectives

- Measuring CPU time with `clock()` and `CLOCKS_PER_SEC`
- Why CPU time is a better metric than wall-clock time here
- Comparing an O(n^2) and an O(n) algorithm on the same task
- Linking runtime to energy use

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Files

| File | Description |
| --- | --- |
| `baseline_loop.c` | Times an empty loop of 100,000,000 iterations |
| `baseline_loop-metrics.md` | Results of three runs (about 0.09 s each) |
| `comparison_algorithms.c` | Naive nested-loop count vs single-pass count on 50,000 values |
| `comparison_algorithms-metrics.md` | Results: about 0.8 s vs under 0.0001 s |
| `instrumentation_lab.c` | Instrumented program that times dataset generation and processing |
| `green_efficiency_analysis.md` | Write-up: methodology, results, energy impact and limits of the experiment |

## Key result

On the same task, the single-pass algorithm ran about **8,000 times faster** than the nested-loop version (average of three runs). Less CPU time means less energy used: see [`green_efficiency_analysis.md`](green_efficiency_analysis.md).

---

Part of [holbertonschool-low_level_programming](../) - Holberton School curriculum.
