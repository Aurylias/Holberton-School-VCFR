# Pagination

Paginating a dataset of popular baby names: simple pagination, hypermedia pagination and deletion-resilient pagination.

## Learning objectives

- Page / page size to start and end indexes
- Hypermedia metadata (`next_page`, `prev_page`, `total_pages`)
- Pagination that stays consistent when rows are deleted

## Requirements

- Ubuntu 20.04 LTS
- Interpreted with `python3`
- Code written to the [pycodestyle](https://pypi.org/project/pycodestyle/) (PEP 8) style
- Needs `Popular_Baby_Names.csv` (not committed)

## Files

| File | Description |
| --- | --- |
| `0-simple_helper_function.py` | `index_range` - start and end index for a page |
| `1-simple_pagination.py` | `Server.get_page` - returns one page of the dataset |
| `2-hypermedia_pagination.py` | `Server.get_hyper` - page plus hypermedia metadata |
| `3-hypermedia_del_pagination.py` | `Server.get_hyper_index` - deletion-resilient pagination by index |

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.
