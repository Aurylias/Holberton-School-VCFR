#include "sort.h"

/**
* partition - Partitions an array
*
* @array: A pointer to the array
* @size: The size of the array
* @min: Start of partition
* @max: End of partition
*
* Return: index of the pivot after partitioning
*/

size_t partition(int *array, size_t size, size_t min, size_t max)
{
	int pivot, tmp;
	size_t i, j;

	pivot = array[max];
	i = min;

	for (j = min; j < max; j++)
	{
		if (array[j] < pivot)
		{
			if (i != j)
			{
				tmp = array[i];
				array[i] = array[j];
				array[j] = tmp;
				print_array(array, size);
			}
			i++;
		}
	}
	if (array[i] != array[max])
	{
		tmp = array[i];
		array[i] = array[max];
		array[max] = tmp;
		print_array(array, size);
	}
	return (i);
}

/**
* quickSort - Recursively sorts a partition of an array
*
* @array: A pointer to the array
* @size: The size of the array
* @min: Start of partition
* @max: End of partition
*
* Return: None
*/

void quickSort(int *array, size_t size, size_t min, size_t max)
{
	size_t pivot_index;

	if (min < max)
	{
		pivot_index = partition(array, size, min, max);
		if (pivot_index > 0)
			quickSort(array, size, min, pivot_index - 1);

		quickSort(array, size, pivot_index + 1, max);
	}
}

/**
* quick_sort - Sorts an array of interger in ascending order
*
* @array: A point to the array to sort
* @size: The sizeize of the array
*
* Return: None
*/

void quick_sort(int *array, size_t size)
{
	if (array == NULL || size < 2)
		return;

	quickSort(array, size, 0, size - 1);
}
