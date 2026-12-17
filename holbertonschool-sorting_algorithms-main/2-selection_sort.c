#include "sort.h"

/**
* swap - Swap value in an array
*
* @arr: The array we want value to be swaped
* @i: Index of the first value
* @j: Index of the second value
*
* Return: None
*/

void swap(int *arr, size_t i, size_t j)
{
	size_t tmp;

	tmp = arr[i];
	arr[i] = arr[j];
	arr[j] = tmp;
}

/**
* selection_sort - Sorts an array of integers in ascending order
*
* @array: A pointer to the array to sort
* @size: The size of the array to sort
*
* Return: None
*/

void selection_sort(int *array, size_t size)
{
	size_t i, j, min;

	if (!array || size < 2)
		return;

	for (i = 0; i + 1 < size; i++)
	{
		min = i;

		for (j = i + 1; j < size; j++)
		{
			if (array[j] < array[min])
				min = j;
		}
		if (min != i)
		{
			swap(array, i, min);
			print_array(array, size);
		}
	}
}
