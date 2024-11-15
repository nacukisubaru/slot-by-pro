import { Order } from 'entities/orders/model/types';
import { FC, useMemo, useState } from 'react';
import { ConfirmOrderButton, TColorText } from './styles';

import checkIcon from 'assets/icons/small-check-icon.svg';
import checkWhiteIcon from 'assets/icons/small-check-icon-white.svg';
import closeWhiteIcon from 'assets/icons/small-close-white-icon.svg';
import { Img } from 'shared/ui/imgStyledComponent';
import { useAppDispatch } from 'shared/lib/store';
import { editOrderConfirmed } from 'entities/orders/model/ordersThunk';

export const OrderConfirm: FC<{ order: Order; mode?: 'default' | 'small' | 'medium' }> = ({ order, mode = 'default' }) => {
	const dispatch = useAppDispatch();
	const [confirmedStatus, setConfirmedStatus] = useState(order.is_confirmed);
	
	const variant = useMemo(() => {
		if (confirmedStatus === null) {
			return 'outlined';
		}

		if (confirmedStatus === true) {
			return 'main';
		}

		if (confirmedStatus === false) {
			return 'danger';
		}
	}, [confirmedStatus])

	const handleClick = async (event: React.SyntheticEvent) => {
		event?.stopPropagation();

		const newStatus = variant === 'outlined' ? true : variant === 'main' ? false : null;

		dispatch(editOrderConfirmed({ is_confirmed: newStatus, id: order.id }));

		setConfirmedStatus(newStatus);
	}

	return (
		<ConfirmOrderButton className="confirm-order"
			variant={variant as TColorText}
			onClick={handleClick}
			mode={mode}
		>
			{variant === 'outlined' && <Img src={checkIcon} />}
			{variant === 'main' && <Img src={checkWhiteIcon} />}
			{variant === 'danger' && <Img src={closeWhiteIcon} />}
		</ConfirmOrderButton>
	);
};
