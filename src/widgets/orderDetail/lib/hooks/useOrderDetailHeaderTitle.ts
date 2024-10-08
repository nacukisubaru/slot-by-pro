import { Order, State, stateMap } from 'entities/orders';
import timer from 'assets/icons/timer-icon-white.svg';
import menComing from 'assets/icons/men-coming-icon.svg';
import document from 'assets/icons/document-icon.svg';
import table from 'assets/icons/table-icon-white.svg';

export const useOrderDetailHeaderTitle = (order: Order) => {
	let title;
	let iconSrc;

	const iconStateMap = {
		[State.DELAY]: timer,
		[State.WAITING]: menComing,
		[State.ENDING]: table,
		[State.EXCEEDING]: table,
	};

	if (order.appointment.dt_visit_end) {
		title = 'Архивная карточка';
		iconSrc = document;
	}

	// TODO доделать после ответа
	if (order.appointment.dt_visit_start && !order.state) {
		title = 'В зале';
		iconSrc = table;
	}

	title = stateMap.get(order.state) || 'Лист ожидания';
	iconSrc = iconStateMap[order.state];

	return {
		title,
		iconSrc,
	};
};
