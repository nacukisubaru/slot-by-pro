import { OrderBookingData } from 'entities/orders/model/types';

export const compareOrderChanges = (
	prevState: OrderBookingData | undefined,
	state: OrderBookingData,
) => {
	return (
		prevState?.dt_start === state.dt_start &&
		prevState?.bypass === state.bypass &&
		JSON.stringify(prevState?.resources) === JSON.stringify(state.resources)
	);
};
