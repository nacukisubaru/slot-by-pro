import { FC, ReactNode } from 'react';
import { State } from 'entities/orders';
import {
	BasicCircleButton,
	TVariant,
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
		[State.LATE]: 'danger',
		[State.HALL]: 'warning',
		[State.WAIT]: 'info',
		[State.ARCHIVE]: 'default',
		[State.LIST]: 'default',
	};

	return (
		<BasicCircleButton
			variant={orderState && (variant[orderState] as TVariant)}
			onClick={onClick}
		>
			{children}
		</BasicCircleButton>
	);
};
