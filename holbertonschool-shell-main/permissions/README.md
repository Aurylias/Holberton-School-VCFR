# Shell - Permissions

Users, groups and file permissions on Linux.

## Learning objectives

- Reading and changing permissions with `chmod` (symbolic and octal)
- Changing owner and group with `chown` / `chgrp`
- Switching user (`su`), listing groups (`groups`, `whoami`)

## Requirements

- Ubuntu 20.04 LTS
- Every script starts with `#!/bin/bash` and is a single command line

## Files

| File | Description |
| --- | --- |
| `0-iam_betty` | Switches the current user to `betty` |
| `1-who_am_i` | Prints the current user |
| `2-groups` | Prints the groups of the current user |
| `3-new_owner` | Makes `betty` the owner of `hello` |
| `4-empty` | Creates an empty file `hello` |
| `5-execute` | Adds execute permission for the owner |
| `6-multiple_permissions` | Sets `rwxr-xr--` on `hello` |
| `7-everybody` | Adds execute permission for everybody |
| `8-James_Bond` | Sets `007` on `hello` |
| `9-John_Doe` | Sets `753` on `hello` |
| `10-mirror_permissions` | Copies the permissions of `olleh` to `hello` |
| `11-directories_permissions` | Adds execute permission to all subdirectories for everybody |
| `12-directory_permissions` | Creates `my_dir` with permissions `751` |
| `13-change_group` | Changes the group of `hello` to `school` |
| `14-change_owner_and_group` | Sets owner `vincent` and group `staff` on every file |
| `15-symbolic_link_permissions` | Same on the symbolic link `_hello` itself |
| `16-if_only` | Changes the owner of `hello` to `vincent` only if it is owned by `guillaume` |

---

Part of [holbertonschool-shell](../) - Holberton School curriculum.
