import { Order } from 'entities/orders/model/types';
import { FC, useEffect, useMemo, useState } from 'react';
import { ConfirmOrderButton, ConfirmOrderButtonWrapper, TColorText } from './styles';

import checkIcon from 'assets/icons/small-check-icon.svg';
import checkWhiteIcon from 'assets/icons/small-check-icon-white.svg';
import closeWhiteIcon from 'assets/icons/small-close-white-icon.svg';
import { Img } from 'shared/ui/imgStyledComponent';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { editOrderConfirmed } from 'entities/orders/model/ordersThunk';
import { selectOrderForBooking } from 'entities/orders/model/selectors';
import { updateOrderDetail } from 'entities/orders/model/ordersSlice';

export const OrderConfirm: FC<{ order: Order; mode?: 'default' | 'small' | 'medium' }> = ({ order, mode = 'default' }) => {
	const orderBooking = useAppSelector(selectOrderForBooking);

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

		setConfirmedStatus(newStatus);

		dispatch(editOrderConfirmed({ is_confirmed: newStatus, id: order.id })).then(res => {
			if ((res.payload as unknown as Order)?.id) {
				dispatch(updateOrderDetail(res.payload as unknown as Order))
			}
		})
	}

	useEffect(() => {
		if (orderBooking?.id === order?.id) {
			setConfirmedStatus(orderBooking?.is_confirmed)
		}
	}, [orderBooking, order?.id])

	return (
		<ConfirmOrderButtonWrapper>
			<ConfirmOrderButton className="confirm-order"
				variant={variant as TColorText}
				onClick={handleClick}
				mode={mode}
			>
				{variant === 'outlined' && <Img src={checkIcon} />}
				{variant === 'main' && <Img src={checkWhiteIcon} />}
				{variant === 'danger' && <Img src={closeWhiteIcon} />}
			</ConfirmOrderButton>
		</ConfirmOrderButtonWrapper>
	);
};
