import {
	getOrderStateIcon,
	getOrderStateTitle,
	Order,
	State,
} from 'entities/orders';
import { useMemo } from 'react';

import { TColorVariant } from 'shared/ui/typography';
import { TContainerVariant } from 'widgets/orderDetail/ui/types';
import { TVariant } from 'shared/ui/buttons/iconButtons/circleButtons';
import { getDiffBetweenDates } from 'shared/lib/time';

interface UseOrderDetailHeaderSettingsParams {
	color: TColorVariant;
	variant: TContainerVariant;
	restTimeVariant: TVariant;
	iconSrc: string;
	isLightIcon: boolean;
	hasEditButton: boolean;
	hasRestTime: boolean;
	title: string;
	timer: string;
}

export const useOrderDetailHeaderSettings = (
	includePenButton: boolean,
	order: Order,
): UseOrderDetailHeaderSettingsParams => {
	const orderState = order.state;
	const visitEnd = order.appointment?.dt_visit_end;
	const visitStart = order.appointment?.dt_visit_start;

	const timer = useMemo(() => {
		const currentDate = new Date();
		const dateStart = new Date(order?.dt_start);

		if (currentDate.getTime() >= dateStart.getTime()) {
			const differenceObj = getDiffBetweenDates(currentDate, dateStart);

			if (differenceObj && differenceObj.minutes > 0) {
				const restMinutes = order.duration - differenceObj.minutes;

				return `${Math.floor(restMinutes / 60)}:${restMinutes % 60}`;
			}
		}

		return '00:00';
	}, [order]);

	const color = useMemo(() => {
		if (visitEnd) {
			return 'main';
		}

		if (visitStart && !orderState) {
			return 'white';
		}

		switch (orderState) {
			case State.DELAY:
				return 'white';
			case State.ENDING:
				return 'white';
			case State.EXCEEDING:
				return 'white';
			default:
				return 'main';
		}
	}, [orderState, visitEnd, visitStart]);

	const variant = useMemo(() => {
		if (visitEnd) {
			return 'default';
		}

		if (visitStart && !orderState) {
			return 'warning';
		}

		switch (orderState) {
			case State.DELAY:
				return 'danger';
			case State.ENDING:
				return 'warning';
			case State.EXCEEDING:
				return 'warning';
			default:
				return 'default';
		}
	}, [orderState, visitEnd, visitStart]);

	const restTimeVariant = useMemo(() => {
		if (visitStart && !orderState) {
			return 'light-warning';
		}

		switch (orderState) {
			case State.DELAY:
				return 'light-danger';
			case State.ENDING:
				return 'light-warning';
			case State.EXCEEDING:
				return 'light-warning';
			default:
				return 'default';
		}
	}, [orderState, visitStart]);

	const iconSrc = getOrderStateIcon(orderState, visitEnd, visitStart);
	const title = getOrderStateTitle(orderState, visitEnd, visitStart);

	const isLightIcon = color === 'white';
	const hasEditButton = includePenButton && !visitEnd;
	const hasRestTime =
		orderState === State.DELAY ||
		orderState === State.ENDING ||
		orderState === State.EXCEEDING ||
		Boolean(visitStart);

	return {
		color,
		variant,
		restTimeVariant,
		iconSrc,
		isLightIcon,
		hasEditButton,
		hasRestTime,
		title,
		timer,
	};
};
