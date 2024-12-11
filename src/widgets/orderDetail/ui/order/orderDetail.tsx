import { FC, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { withPreloader } from 'shared/ui/spinner';
import { Panel } from 'shared/ui/panel';
import { useModal } from 'shared/lib/modal';
import {
	getOrder,
	OrderInfo,
	resetBookingData,
	resetOrderDetail,
	selectOrderBookingData,
	selectOrderForBooking,
	selectOrderLoader,
	selectOrdersError,
	setBookingApplicationMod,
	useOrderInfo,
} from 'entities/orders';
import { OrderDetailButtons } from '../buttons/orderDetailButtons';
import { OrderDetailProps } from '../types';
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';
import { OrderDetailHeader } from './orderDetailHeader';
import { MAIN_BG_COLOR } from 'shared/consts';
import { getOrdersNext } from 'entities/orders/model/ordersThunk';

export const OrderDetail: FC<OrderDetailProps> = ({
	goToBookingBtn = false,
	fetchData,
	includeButtons = true,
	maxHeightPanel = '',
	includePenButton = true,
	includeContactInfo = true,
	includeCloseButton = true,
	infoTitle = 'Детали бронирования',
	softDesign = false,
	includePenButtonInPerson = true,
	updateOrderInPersonModal,
}) => {
	const OrderInfoWithLoader = withPreloader(OrderInfo);

	const { isOpen, selectedId, close } = useOrderInfo();

	const order = useAppSelector(selectOrderForBooking);
	const orderBookingData = useAppSelector(selectOrderBookingData);

	const isLoading = useAppSelector(selectOrderLoader);
	const error = useAppSelector(selectOrdersError);

	const [bookingIsOpen, setBookingOpen] = useState(false);

	const dispatch = useAppDispatch();
	const { openModal } = useModal();

	useEffect(() => {
		if (isOpen && selectedId) {
			dispatch(getOrder({ id: selectedId }));
		}
	}, [isOpen, selectedId, dispatch]);

	useEffect(() => {
		if (orderBookingData.dt_start) {
			setBookingOpen(true);
		} else if (bookingIsOpen) {
			close();
			setBookingOpen(false);
		}
	}, [orderBookingData, bookingIsOpen, close]);

	const closeDetail = () => {
		close();
		dispatch(resetOrderDetail());
		dispatch(resetBookingData());
		dispatch(getOrdersNext({}));
	};

	const editBooking = async () => {
		if (order) {
			if (!order.appointment) {
				await dispatch(setBookingApplicationMod({ isWork: true }));
			} else {
				await dispatch(setBookingApplicationMod({ isWork: false }));
			}

			openModal();
		}
	};

	useEffect(() => {
		if (!order) {
			close?.();
		}
	}, [order, close]);

	return (
		<Panel
			isOpen={isOpen}
			mediaHeight={true}
			maxHeight={maxHeightPanel}
			includePadding={false}
			background={softDesign ? MAIN_BG_COLOR : undefined}
			roundedBorders={softDesign}
		>
			{!isLoading && order && (
				<OrderDetailHeader
					includeCloseButton={includeCloseButton}
					includePenButton={includePenButton}
					open={editBooking}
					close={closeDetail}
					order={order}
					roundedBorders={softDesign}
				/>
			)}

			<ModalProvider>
				<PersonModalCard
					showOrderEdit={includePenButtonInPerson}
					updateOrder={updateOrderInPersonModal}
				/>
				<OrderInfoWithLoader
					order={order}
					includeContactInfo={includeContactInfo}
					title={infoTitle}
					isLoading={isLoading}
					error={error}
				/>
			</ModalProvider>

			{!isLoading && order && includeButtons && (
				<OrderDetailButtons
					order={order}
					goToBookingBtn={goToBookingBtn}
					fetchData={fetchData}
				/>
			)}
		</Panel>
	);
};
