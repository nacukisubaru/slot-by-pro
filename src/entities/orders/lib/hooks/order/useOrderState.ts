import { Order, State } from 'entities/orders/model/types';

const defaultOrderStateValues = {
	isVisitProgress: false,
	isVisitDelay: false,
	isVisitWaiting: false,
	isVisitEnd: false,
	isOrderExists: false,
};

export const useOrderState = (order?: Order) => {
	if (!order) {
		return defaultOrderStateValues;
	}

	const isVisitDelay = order.state === State.DELAY;
	const isVisitEnd = Boolean(order.appointment?.dt_visit_end);
	const isVisitWaiting = order.state === State.WAITING;
	let isVisitProgress = false;
	let isOrderExists = false;

	if (
		(order.appointment?.dt_visit_start && !order.state && !isVisitEnd) ||
		order.state === State.ENDING ||
		order.state === State.EXCEEDING
	) {
		isVisitProgress = true;
	}

	if (!order.appointment?.dt_visit_start && !order.state && !isVisitEnd) {
		isOrderExists = true;
	}

	return {
		isVisitProgress,
		isVisitDelay,
		isVisitWaiting,
		isVisitEnd,
		isOrderExists,
	};
};
