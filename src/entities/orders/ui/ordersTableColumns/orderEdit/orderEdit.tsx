import { setBookingApplicationMod } from 'entities/orders/model/ordersSlice';
import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { EditContainer } from './styles';

export const OrderEdit: FC<{ order: Order }> = ({ order }) => {
	const dispatch = useAppDispatch();
	const { openModal } = useModal();

	const editBooking = async() => {
		if (order) {
			if (!order.appointment) {
				await dispatch(setBookingApplicationMod({isWork: true}));
			} else {
				await dispatch(setBookingApplicationMod({isWork: false}));
			}
			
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
