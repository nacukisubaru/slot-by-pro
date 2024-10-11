import { Order, useOrderState } from 'entities/orders';
import { useMemo } from 'react';

import { TopButtonsContainerVariants } from 'widgets/orderDetail/ui/types';

interface UseOrderDetailHeaderParams {
	variant: TopButtonsContainerVariants;
}

export const useOrderDetailHeader = (
	order: Order,
): UseOrderDetailHeaderParams => {
	const { isVisitEnd, isVisitProgress, isVisitDelay } = useOrderState(order);

	const variant = useMemo(() => {
		if (isVisitEnd) {
			return 'default';
		}

		if (isVisitProgress) {
			return 'warning';
		}

		if (isVisitDelay) {
			return 'danger';
		}

		return 'default';
	}, [isVisitEnd, isVisitProgress, isVisitDelay]);

	return {
		variant,
	};
};
