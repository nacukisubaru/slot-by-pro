import { setBookingApplicationMod } from 'entities/orders/model/ordersSlice';
import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { EditContainer } from './styles';
import { useOrderInfo } from 'entities/orders/lib/hooks/order/useOrderInfo';

export const OrderEdit: FC<{ order: Order }> = ({ order }) => {
	const dispatch = useAppDispatch();
	const { openModal } = useModal();
	const { open, setSelectedId } = useOrderInfo();

	const selectOrder = (id: number) => {
		open();
		setSelectedId(id);
		openModal();
	};

	const editBooking = async () => {
		if (order) {
			selectOrder(order.id);

			if (!order.appointment) {
				await dispatch(setBookingApplicationMod({isWork: true}));
			} else {
				await dispatch(setBookingApplicationMod({isWork: false}));
			}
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
