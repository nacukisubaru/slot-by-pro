import { FC, ReactNode } from 'react';
import { State } from 'entities/orders';
import {
	BasicCircleButton,
	BasicCircleButtonVariant,
} from 'shared/ui/buttons/iconButtons/circleButtons';

interface TableButtonProps {
	children: ReactNode;
	orderState?: State;
	onClick?: () => void;
}

export const TableButton: FC<TableButtonProps> = ({
	children,
	orderState,
	onClick,
}) => {
	const variant = {
		[State.DELAY]: 'danger',
		[State.ENDING]: 'warning',
		[State.EXCEEDING]: 'warning',
		[State.WAITING]: 'info',
	};

	return (
		<BasicCircleButton
			variant={
				orderState && (variant[orderState] as BasicCircleButtonVariant)
			}
			onClick={onClick}
		>
			{children}
		</BasicCircleButton>
	);
};
