import { Order } from 'entities/orders';
import { OrderBookingData } from 'entities/orders/model/types';
import { isArrayEquals } from 'shared/lib/core';

export const compareOrderChanges = (
	orderDetail: Order | null,
	bookingData: OrderBookingData,
) => {
	return (
		orderDetail?.dt_start === bookingData.dt_start &&
		orderDetail.participants_count === bookingData.participants_count &&
		orderDetail.duration === bookingData.duration &&
		orderDetail.notes === bookingData.notes &&
		orderDetail.prepayment_amount?.toString() === bookingData.prepayment_amount &&
		orderDetail.person?.name === bookingData.person?.name &&
		isArrayEquals(orderDetail.tags, bookingData.tags)
	);
};
