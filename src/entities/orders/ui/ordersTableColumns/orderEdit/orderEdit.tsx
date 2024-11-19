import { setBookingApplicationMod } from 'entities/orders/model/ordersSlice';
import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { EditContainer } from './styles';
import { useOrderInfo } from 'entities/orders/lib/hooks/order/useOrderInfo';
import { getOrder } from 'entities/orders/model/ordersThunk';

export const OrderEdit: FC<{ order: Order }> = ({ order }) => {
	const dispatch = useAppDispatch();
	const { openModal } = useModal();
	const { open } = useOrderInfo();

	const editBooking = async (event?: React.SyntheticEvent) => {
		event?.stopPropagation();

		if (order) {
			await dispatch(getOrder({ id: order?.id }));

			if (!order.appointment) {
				await dispatch(setBookingApplicationMod({ isWork: true }));
			} else {
				await dispatch(setBookingApplicationMod({ isWork: false }));
			}

			open();
			openModal();
		}
	};

	return (
		<EditContainer className="edit-order">
			<PenIconButton
				onClick={editBooking}
			/>
		</EditContainer>
	);
};
