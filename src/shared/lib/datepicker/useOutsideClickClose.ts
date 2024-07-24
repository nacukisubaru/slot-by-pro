import { useCallback, useEffect } from "react";

export const useOutsideClickClose = (close: () => void, className: string) => {

    const isClickOutsideElement = (e: MouseEvent, elementClass: string): boolean => {
        const element = document.querySelector(`.${elementClass}`) as HTMLElement | null;

        if (element) {
            const { top, left, bottom, right } = element.getBoundingClientRect();
            const { clientX, clientY } = e;

            return (
                clientX < left ||
                clientX > right ||
                clientY < top ||
                clientY > bottom
            );
        }

        return false;
    };

    const closeCalendar = useCallback((e: MouseEvent) => {
        if (e.target) {
            if (isClickOutsideElement(e, className)) {
                close();
            }
        }
    }, [close, className]);

    useEffect(() => {
        document.addEventListener('click', closeCalendar);
        return () => {
            document.removeEventListener('click', closeCalendar);
        }
    }, [closeCalendar]);
}