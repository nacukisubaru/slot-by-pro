import { FC, ReactNode, useMemo } from 'react';
import { State } from 'entities/orders';
import { BasicCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';

interface TableButtonProps {
	children: ReactNode;
	orderState?: State;
	onClick?: () => void;
}

export const TableButton: FC<TableButtonProps> = ({
	children,
	orderState = null,
	onClick,
}) => {
	const variant = useMemo(() => {
		switch (orderState) {
			case State.LATE:
				return 'danger';
			case State.HALL:
				return 'warning';
			case State.WAIT:
				return 'info';
			default:
				return 'default';
		}
	}, [orderState]);

	return (
		<BasicCircleButton variant={variant} onClick={onClick}>
			{children}
		</BasicCircleButton>
	);
};
