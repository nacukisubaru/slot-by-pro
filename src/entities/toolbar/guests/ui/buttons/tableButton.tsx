import { FC, ReactNode, SyntheticEvent } from 'react';
import { State } from 'entities/orders';
import {
	BasicCircleButton,
	BasicCircleButtonVariant,
} from 'shared/ui/buttons/iconButtons/circleButtons';

interface TableButtonProps {
	children: ReactNode;
	orderState?: State;
	onClick?: (event: SyntheticEvent) => void;
}

export const TableButton: FC<TableButtonProps> = ({
	children,
	orderState,
	onClick,
}) => {
	const variant: Record<State, BasicCircleButtonVariant> = {
		[State.DELAY]: 'danger',
		[State.ENDING]: 'warning',
		[State.EXCEEDING]: 'warning',
		[State.WAITING]: 'info',
	};

	return (
		<BasicCircleButton
			variant={orderState && variant[orderState]}
			onClick={onClick}
		>
			{children}
		</BasicCircleButton>
	);
};
