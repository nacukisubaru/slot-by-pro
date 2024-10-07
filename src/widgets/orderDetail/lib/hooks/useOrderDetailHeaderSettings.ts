import { State } from 'entities/orders';
import { useMemo } from 'react';

import timer from 'assets/icons/timer-icon-white.svg';
import menComing from 'assets/icons/men-coming-icon.svg';
import document from 'assets/icons/document-icon.svg';
import table from 'assets/icons/table-icon-white.svg';
import { TColorVariant } from 'shared/ui/typography';
import { TContainerVariant } from 'widgets/orderDetail/ui/types';
import { TVariant } from 'shared/ui/buttons/iconButtons/circleButtons';

interface UseOrderDetailHeaderSettingsParams {
	color: TColorVariant;
	variant: TContainerVariant;
	restTimeVariant: TVariant;
	iconSrc: string;
	isLightIcon: boolean;
	hasEditButton: boolean;
	hasRestTime: boolean;
}

export const useOrderDetailHeaderSettings = (
	orderState: State,
	includePenButton: boolean,
): UseOrderDetailHeaderSettingsParams => {
	const color = useMemo(() => {
		switch (orderState) {
			case State.LATE:
				return 'white';
			case State.HALL:
				return 'white';
			default:
				return 'main';
		}
	}, [orderState]);

	const variant = useMemo(() => {
		switch (orderState) {
			case State.LATE:
				return 'danger';
			case State.HALL:
				return 'warning';
			default:
				return 'default';
		}
	}, [orderState]);

	const restTimeVariant = useMemo(() => {
		switch (orderState) {
			case State.LATE:
				return 'light-danger';
			case State.HALL:
				return 'light-warning';
			default:
				return 'default';
		}
	}, [orderState]);

	const iconMap = {
		[State.LATE]: timer,
		[State.WAIT]: menComing,
		[State.HALL]: table,
		[State.ARCHIVE]: document,
		[State.LIST]: '',
	};

	const isLightIcon = color === 'white';
	const hasEditButton = includePenButton && orderState !== State.ARCHIVE;
	const hasRestTime = orderState === State.LATE || orderState === State.HALL;
	const iconSrc = iconMap[orderState];

	return {
		color,
		variant,
		restTimeVariant,
		iconSrc,
		isLightIcon,
		hasEditButton,
		hasRestTime,
	};
};
