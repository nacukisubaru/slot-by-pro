import { State } from 'entities/orders/model/types';
import { stateMap } from './data/map';

export const getOrderStateTitle = (
	orderState: State,
	visitEnd: string,
	visitStart: string,
) => {
	if (visitEnd) {
		return 'Архивная карточка';
	}

	if (visitStart && !orderState) {
		return stateMap.get(State.ENDING) as string;
	}

	return stateMap.get(orderState) || 'Лист ожидания';
};
