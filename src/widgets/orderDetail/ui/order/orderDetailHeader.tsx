import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

import { TopButtonsContainer } from '../styles';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, useMemo } from 'react';
import { OrderDetailHeaderProps } from '../types';
import { State, stateTextMap } from 'entities/orders';
import timer from 'assets/icons/timer-icon-white.svg';
import menComing from 'assets/icons/men-coming-icon.svg';
import document from 'assets/icons/document-icon.svg';
import table from 'assets/icons/table-icon-white.svg';
import { BasicCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';

export const OrderDetailHeader: FC<OrderDetailHeaderProps> = ({
	includeCloseButton,
	includePenButton,
	roundedBorders = false,
	open,
	close,
	orderState,
}) => {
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
				return 'danger-light';
			case State.HALL:
				return 'warning-light';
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

	return (
		<TopButtonsContainer
			$colorVariant={variant}
			$roundedBorders={roundedBorders}
		>
			<Flex $gap="4px" $alignItems="center">
				<Typography
					colorVariant={color}
					icon={{
						src: iconMap[orderState],
						size: 'medium',
					}}
				>
					{stateTextMap.get(orderState)}
				</Typography>
				{hasRestTime && (
					<BasicCircleButton variant={restTimeVariant}>
						{/* TODO add current time */}
						{'2:19'}
					</BasicCircleButton>
				)}
			</Flex>
			<Flex>
				{hasEditButton && (
					<PenIconButton onClick={open} light={isLightIcon} />
				)}
				{includeCloseButton && (
					<CloseIconButton onClick={close} light={isLightIcon} />
				)}
			</Flex>
		</TopButtonsContainer>
	);
};
