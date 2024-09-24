import { useCallback, useEffect } from 'react';

export const useOutsideClickClose = (close: () => void, className: string) => {
	const isClickOutsideElement = (
		e: MouseEvent,
		elementClass: string,
	): boolean => {
		const elements = document.getElementsByClassName(elementClass);

		if (elements.length === 0) {
			return false;
		}

		const { clientX, clientY } = e;

		const existInBoundariesList = [];

		for (let i = 0; i < elements.length; i++) {
			const element = elements[i] as HTMLElement;
			const { top, left, bottom, right } =
				element.getBoundingClientRect();

			existInBoundariesList.push(
				clientX < left ||
					clientX > right ||
					clientY < top ||
					clientY > bottom,
			);
		}

		if (existInBoundariesList.includes(false)) {
			return false;
		}

		return true;
	};

	const closeCalendar = useCallback(
		(e: MouseEvent) => {
			if (e.target) {
				if (isClickOutsideElement(e, className)) {
					close();
				}
			}
		},
		[close, className],
	);

	useEffect(() => {
		document.addEventListener('click', closeCalendar);
		return () => {
			document.removeEventListener('click', closeCalendar);
		};
	}, [closeCalendar]);
};
