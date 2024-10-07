import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

import { TopButtonsContainer } from '../styles';
import { TColorVariant, Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, useEffect, useState } from 'react';
import { OrderDetailHeaderProps } from '../types';
import { stateMap, stateUIMap } from 'entities/orders';

export const OrderDetailHeader: FC<OrderDetailHeaderProps> = ({
	includeCloseButton,
	includePenButton,
	roundedBorders = false,
	open,
	close,
	status,
}) => {
	const [colorText, setColorText] = useState<TColorVariant>('main');

	useEffect(() => {
		switch (status) {
			case 'appointed':
				setColorText('white');
				break;
			case 'visit_started':
				setColorText('white');
				break;
			case 'visit_missed':
				setColorText('white');
				break;
			default:
				setColorText('main');
				break;
		}
	}, [status]);

	return (
		<TopButtonsContainer
			$colorVariant={stateUIMap.get(status)}
			$roundedBorders={roundedBorders}
		>
			<Typography colorVariant={colorText}>{stateMap.get(status)}</Typography>
			<Flex>
				{includePenButton && <PenIconButton onClick={open} light={colorText === 'white'} />}
				{includeCloseButton && <CloseIconButton onClick={close} light={colorText === 'white'} />}
			</Flex>
		</TopButtonsContainer>
	);
};
