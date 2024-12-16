import { useCallback, useEffect } from 'react';

export const useOutsideClickClose = (close: () => void, id: string) => {
	const closeCalendar = useCallback(
		(event: MouseEvent) => {
			const container = document.getElementById(id);

			if (container && !container.contains(event.target as HTMLElement)) {
				close();
			}
		},
		[close, id],
	);

	useEffect(() => {
		document.addEventListener('click', closeCalendar);
		return () => {
			document.removeEventListener('click', closeCalendar);
		};
	}, [closeCalendar]);
};
