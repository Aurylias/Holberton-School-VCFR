# NoSQL - MongoDB

MongoDB from the shell and from Python (PyMongo): CRUD operations, queries and log statistics.

## Learning objectives

- Difference between SQL and NoSQL
- Documents and collections
- CRUD from the Mongo shell
- Using MongoDB from Python with PyMongo

## Requirements

- MongoDB, PyMongo

## Files

| File | Description |
| --- | --- |
| `0-list_databases` | Lists all databases |
| `1-use_or_create_database` | Creates or switches to `my_db` |
| `2-insert` | Inserts a document in `school` |
| `3-all` | Lists all documents |
| `4-match` | Lists documents matching a name |
| `5-count` | Counts documents |
| `6-update` | Adds an attribute to matching documents |
| `7-delete` | Deletes matching documents |
| `8-all.py` | `list_all` - lists all documents of a collection |
| `9-insert_school.py` | `insert_school` - inserts a document from kwargs |
| `10-update_topics.py` | `update_topics` - updates the topics of a school |
| `11-schools_by_topic.py` | `schools_by_topic` - schools with a given topic |
| `12-log_stats.py` | Statistics about Nginx logs stored in MongoDB |

## Usage

```bash
cat 3-all | mongosh my_db
./12-log_stats.py
```

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.
