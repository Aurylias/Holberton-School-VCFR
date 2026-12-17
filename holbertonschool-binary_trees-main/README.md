# C - Binary trees

A small binary tree library in C: creating and deleting trees, traversals, and measuring their properties (height, depth, size, balance, full / perfect trees).

## Learning objectives

- What a binary tree is, and the difference with a binary search tree
- Vocabulary: root, leaf, parent, sibling, uncle, depth, height, size
- Pre-order, in-order and post-order traversals
- What makes a tree complete, full, perfect or balanced
- Using recursion on tree structures

## Requirements

- Ubuntu 20.04 LTS
- Compiled with `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`
- Code written to the [Betty](https://github.com/hs-hq/Betty) style

## Data structure

```c
typedef struct binary_tree_s
{
	int n;
	struct binary_tree_s *parent;
	struct binary_tree_s *left;
	struct binary_tree_s *right;
} binary_tree_t;
```

## Files

| File | Description |
| --- | --- |
| `binary_trees.h` | Structure and prototypes |
| `0-binary_tree_node.c` | `binary_tree_node` - creates a node |
| `1-binary_tree_insert_left.c` | `binary_tree_insert_left` - inserts a node as left child |
| `2-binary_tree_insert_right.c` | `binary_tree_insert_right` - inserts a node as right child |
| `3-binary_tree_delete.c` | `binary_tree_delete` - deletes an entire tree |
| `4-binary_tree_is_leaf.c` | `binary_tree_is_leaf` - checks if a node is a leaf |
| `5-binary_tree_is_root.c` | `binary_tree_is_root` - checks if a node is the root |
| `6-binary_tree_preorder.c` | `binary_tree_preorder` - pre-order traversal |
| `7-binary_tree_inorder.c` | `binary_tree_inorder` - in-order traversal |
| `8-binary_tree_postorder.c` | `binary_tree_postorder` - post-order traversal |
| `9-binary_tree_height.c` | `binary_tree_height` - height of a tree |
| `10-binary_tree_depth.c` | `binary_tree_depth` - depth of a node |
| `11-binary_tree_size.c` | `binary_tree_size` - number of nodes |
| `12-binary_tree_leaves.c` | `binary_tree_leaves` - number of leaves |
| `13-binary_tree_nodes.c` | `binary_tree_nodes` - number of nodes with at least one child |
| `14-binary_tree_balance.c` | `binary_tree_balance` - balance factor |
| `15-binary_tree_is_full.c` | `binary_tree_is_full` - checks if every node has 0 or 2 children |
| `16-binary_tree_is_perfect.c` | `binary_tree_is_perfect` - checks if the tree is perfect |
| `17-binary_tree_sibling.c` | `binary_tree_sibling` - sibling of a node |
| `18-binary_tree_uncle.c` | `binary_tree_uncle` - uncle of a node |

## Usage

```bash
gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 9-main.c 9-binary_tree_height.c 0-binary_tree_node.c -o height
./height
```

`binary_tree_print.c` and the `*-main.c` test files are provided by Holberton School and are not part of this repository.

## Author

- Bryce Vermorel - [@Aurylias](https://github.com/Aurylias)
