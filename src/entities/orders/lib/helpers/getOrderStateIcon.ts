import { State } from 'entities/orders/model/types';

import timer from 'assets/icons/timer-icon-white.svg';
import menComing from 'assets/icons/men-coming-icon.svg';
import document from 'assets/icons/document-icon.svg';
import table from 'assets/icons/table-icon-white.svg';

export const getOrderStateIcon = (
	orderState: State,
	visitEnd: string,
	visitStart: string,
) => {
	const iconStateMap = {
		[State.DELAY]: timer,
		[State.WAITING]: menComing,
		[State.ENDING]: table,
		[State.EXCEEDING]: table,
	};

	if (visitEnd) {
		return document;
	}

	if (visitStart && !orderState) {
		return table;
	}

	return iconStateMap[orderState];
};
