# Shell - I/O redirections and filters

Redirecting input and output, and combining filters with pipes.

## Learning objectives

- Standard input, output and error
- Redirections `>`, `>>`, `<` and pipes `|`
- Filters: `head`, `tail`, `sort`, `uniq`, `grep`, `tr`, `rev`, `cut`, `wc`, `find`
- Escaping special characters

## Requirements

- Ubuntu 20.04 LTS
- Every script starts with `#!/bin/bash` and is a single command line

## Files

| File | Description |
| --- | --- |
| `0-hello_world` | Prints `Hello, World` |
| `1-confused_smiley` | Prints `"(Ôo)'` |
| `2-hellofile` | Displays `/etc/passwd` |
| `3-twofiles` | Displays `/etc/passwd` then `/etc/hosts` |
| `4-lastlines` | Last 10 lines of `/etc/passwd` |
| `5-firstlines` | First 10 lines of `/etc/passwd` |
| `6-third_line` | Third line of the file `iacta` |
| `7-file` | Creates a file whose name is full of special characters |
| `8-cwd_state` | Writes `ls -la` into `ls_cwd_content` |
| `9-duplicate_last_line` | Duplicates the last line of `iacta` |
| `10-no_more_js` | Deletes every `.js` file recursively |
| `11-directories` | Counts subdirectories recursively |
| `12-newest_files` | Lists the 10 newest files |
| `13-unique` | Prints lines that appear only once |
| `14-findthatword` | Lines of `/etc/passwd` containing `root` |
| `15-countthatword` | Counts lines of `/etc/passwd` containing `bin` |
| `16-whatsnext` | Lines containing `root` and the 3 lines after |
| `17-hidethisword` | Lines of `/etc/passwd` without `bin` |
| `18-letteronly` | Lines of `sshd_config` starting with a letter |
| `19-AZ` | Replaces `A` by `Z` and `c` by `e` |
| `20-hiago` | Removes every `c` and `C` |
| `21-reverse` | Reverses its input |
| `22-users_and_homes` | Users and home directories, sorted |
| `23-empty_casks` | Finds empty files and directories |

---

Part of [holbertonschool-shell](../) - Holberton School curriculum.
