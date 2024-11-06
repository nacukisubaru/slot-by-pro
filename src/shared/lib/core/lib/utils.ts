export const toCapitalize = (str: string) => {
	return str.charAt(0).toUpperCase() + str.slice(1);
};

export const isArrayEquals = (
	array1: number[] | string[],
	array2: number[] | string[],
) => {
	return (
		array1.length == array2.length &&
		array1.every(function (element, index) {
			return (
				element === array2[index] ||
				array2.find(elem => elem === element)
			);
		})
	);
};
