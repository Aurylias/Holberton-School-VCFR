# SQL - Joins

Joining tables in a school database (students, courses, enrollments, instructors, assignments, registrations) and a library database (books, authors).

## Learning objectives

- `INNER JOIN` vs `LEFT JOIN`
- Joining more than two tables
- Counting with `GROUP BY` after a join
- Subqueries (`IN`, comparison to an average)

## Requirements

- SQLite 3

## Files

| File | Description |
| --- | --- |
| `1-books-with-authors.sql` | Books with their author |
| `2-authors-with-books.sql` | Every author, with or without books |
| `3-students-and-courses.sql` | Students and the courses they are enrolled in |
| `4-courses-and-students.sql` | Every course, with or without students |
| `5-students-with-enrollments.sql` | Students with at least one enrollment (subquery) |
| `6-courses-above-average.sql` | Courses with more enrollments than average |
| `7-course-enrollment-count.sql` | Number of enrollments per course |
| `8-courses-and-instructors.sql` | Courses with their instructor |
| `9-instructors-and-courses.sql` | Every instructor, with or without courses |
| `10-students-and-registered-courses.sql` | Students and their registered courses |
| `11-course-registration-count.sql` | Number of registrations per course |
| `12-students-with-registrations.sql` | Students with at least one registration |
| `13-courses-above-average-assignments.sql` | Courses with more assignments than average |
| `14-courses-and-assignments.sql` | Every course with its assignments |
| `15-instructors-with-active-courses.sql` | Instructors whose courses have registrations |

## Usage

```bash
sqlite3 academy.db < 7-course-enrollment-count.sql
```

---

Part of [holbertonschool-data_modeling_and_persistence](../) - Holberton School curriculum.
