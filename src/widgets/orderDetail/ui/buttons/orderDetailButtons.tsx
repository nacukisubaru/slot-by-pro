import { Flex } from 'shared/ui/flex';
import { FC, Fragment } from 'react';
import { useAppDispatch } from 'shared/lib/store';
import { toCancelBooking, toWaitingList, useOrderInfo } from 'entities/orders';
import { ButtonContainer, Padding } from '../styles';
import { OrderDetailButtonsProps } from '../types';
import { OrderDetailCancelConfirm } from './orderDetailCancelConfirm';
import { ModalProvider } from 'shared/ui/modal';
import { OrderDetailMainButton } from './orderDetailMainButton';
import { useLocation } from 'react-router-dom';
import { OrderDetailWaitingConfirm } from './orderDetailWaitingConfirm';
import { OrderDetailRemoveConfirm } from './orderDetailRemoveConfirm';
import { OrderRestoreButtons } from './orderRestoreButtons';

export const OrderDetailButtons: FC<OrderDetailButtonsProps> = props => {
	const dispatch = useAppDispatch();
	const { selectedId, close } = useOrderInfo();
	const { pathname } = useLocation();

	const { order, fetchData } = props;

	const dispatchToWaitingList = async () => {
		return await dispatch(toWaitingList({ id: selectedId }));
	};

	const cancelBook = async () => {
		return await dispatch(toCancelBooking({ id: selectedId }));
	};

	const fetchAfterAction = () => {
		if (pathname !== '/') {
			fetchData?.();
		}
	};

	return (
		<Fragment>
			{order && (
				<Padding>
					<ButtonContainer>
						<OrderDetailMainButton {...props} />
					</ButtonContainer>
					<OrderRestoreButtons
						orderId={order.id}
						order={order}
						status={order.status}
						dateEnd={order.dt_end}
					/>
					{order.status === 'appointed' && (
						<Flex $justify="space-between">
							<ModalProvider>
								<OrderDetailCancelConfirm
									cancelBook={cancelBook}
									onSuccessFetchData={fetchData}
									order={order}
								/>
							</ModalProvider>

							<ModalProvider>
								<OrderDetailWaitingConfirm
									dispatchToWaitingList={
										dispatchToWaitingList
									}
									onSuccessFetchData={fetchAfterAction}
									person={order?.person}
									onClose={close}
								/>
							</ModalProvider>
						</Flex>
					)}
					{order.status === 'waiting_list' && (
						<ModalProvider>
							<OrderDetailRemoveConfirm
								removeFromWaitingList={cancelBook}
								onSuccessFetchData={fetchAfterAction}
								person={order?.person}
							/>
						</ModalProvider>
					)}
				</Padding>
			)}
		</Fragment>
	);
};
