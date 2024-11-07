import { OrderBookingData } from 'entities/orders/model/types';

export const existsChanges = (bookingData: OrderBookingData) => {
	return (
		bookingData.participants_count !== 1 ||
		bookingData.notes ||
		bookingData.person?.name ||
		bookingData.tags.length
	);
};
