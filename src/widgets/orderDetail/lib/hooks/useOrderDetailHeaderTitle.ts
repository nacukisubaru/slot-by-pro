import { Order, useOrderState } from 'entities/orders';
import timer from 'assets/icons/timer-icon-white.svg';
import menComing from 'assets/icons/men-coming-icon.svg';
import document from 'assets/icons/document-icon.svg';
import table from 'assets/icons/table-icon-white.svg';

export const useOrderDetailHeaderTitle = (order: Order) => {
	const {
		isVisitEnd,
		isVisitProgress,
		isVisitDelay,
		isVisitWaiting,
		isOrderExists,
		isWaitingList,
	} = useOrderState(order);

	let title;
	let iconSrc = '';

	if (isVisitEnd) {
		title = 'Архивная карточка';
		iconSrc = document;
	}

	if (isVisitProgress) {
		title = 'В зале';
		iconSrc = table;
	}

	if (isVisitDelay) {
		title = 'Гость задерживается';
		iconSrc = timer;
	}

	if (isVisitWaiting) {
		title = 'Гость скоро придёт';
		iconSrc = menComing;
	}

	if (isWaitingList) {
		title = 'Лист ожидания';
	}

	if (isOrderExists) {
		title = '';
	}

	return {
		title,
		iconSrc,
	};
};
