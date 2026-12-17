#include "sort.h"

/**
* swap_with_prev - Swap the current value with the previous
*
* @list: A pointer to the list to swap
* @node : A pointer to the current node
*
* Return: None
*/

void swap_with_prev(listint_t **list, listint_t *node)
{
	listint_t *prev = node->prev;
	listint_t *before = prev->prev;
	listint_t *after = node->next;

	if (before)
		before->next = node;
	else
		*list = node;

	node->prev = before;
	node->next = prev;

	prev->prev = node;
	prev->next = after;

	if (after)
		after->prev = prev;
}

/**
* insertion_sort_list - Sort a doubly linked list of integer in ascending order
*
* @list: A pointer to the list to order
*
* Return: None
*/

void insertion_sort_list(listint_t **list)
{
	listint_t *node, *next;

	if (!list || !*list || !(*list)->next)
		return;

	for (node = (*list)->next; node; node = next)
	{
		next = node->next;

		while (node->prev && (node->prev->n > node->n))
		{
			swap_with_prev(list, node);
			print_list(*list);
		}
	}
}
