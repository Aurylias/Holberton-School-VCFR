# MySQL - Advanced

Advanced MySQL: constraints, indexes, triggers, stored procedures, functions and views.

## Learning objectives

- Table constraints (`UNIQUE`, `ENUM`, `NOT NULL`)
- Indexes, including on a prefix of a column
- Triggers
- Stored procedures and functions
- Views

## Requirements

- MySQL
- Every file starts with a comment describing the task

## Files

| File | Description |
| --- | --- |
| `0-uniq_users.sql` | Creates a `users` table with a unique email |
| `1-country_users.sql` | Same, with a `country` enumeration |
| `2-fans.sql` | Ranks band origins by number of fans |
| `3-glam_rock.sql` | Lists Glam rock bands by lifespan |
| `4-store.sql` | Trigger: decreases item quantity after an order |
| `5-valid_email.sql` | Trigger: resets `valid_email` when the email changes |
| `6-bonus.sql` | Procedure `AddBonus` - adds a correction for a student |
| `7-average_score.sql` | Procedure `ComputeAverageScoreForUser` |
| `8-index_my_names.sql` | Index on the first letter of `name` |
| `9-index_name_score.sql` | Index on the first letter of `name` and `score` |
| `10-div.sql` | Function `SafeDiv` - returns 0 when dividing by 0 |
| `11-need_meeting.sql` | View `need_meeting` - students who need a meeting |

## Usage

```bash
cat 2-fans.sql | mysql -uroot -p holberton
```

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.
