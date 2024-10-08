import { Order, State } from 'entities/orders';
import { useMemo } from 'react';

import { TopButtonsContainerVariants } from 'widgets/orderDetail/ui/types';

interface UseOrderDetailHeaderParams {
	variant: TopButtonsContainerVariants;
}

export const useOrderDetailHeader = (
	order: Order,
): UseOrderDetailHeaderParams => {
	const orderState = order.state;
	const visitEnd = order.appointment?.dt_visit_end;
	const visitStart = order.appointment?.dt_visit_start;

	const variant = useMemo(() => {
		if (visitEnd) {
			return 'default';
		}

		// TODO доделать после ответа
		if (
			(visitStart && !orderState) ||
			orderState === State.ENDING ||
			orderState === State.EXCEEDING
		) {
			return 'warning';
		}

		if (orderState === State.DELAY) {
			return 'danger';
		}

		return 'default';
	}, [orderState, visitEnd, visitStart]);

	return {
		variant,
	};
};
