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
* bubble_sort - Sorts an array of integers in ascending order using
*
* @array: The array to sort
* @size: The size of the array
*
* Return: None
*/

void bubble_sort(int *array, size_t size)
{
	size_t i, j;

	if (array == NULL || size < 2)
		return;

	for (i = 0; i < size - 1; i++)
	{
		for (j = 0; j < size - i - 1; j++)
		{
			if (array[j] > array[j + 1])
			{
				swap(array, j, j + 1);
				print_array(array, size);
			}
		}
	}
}
