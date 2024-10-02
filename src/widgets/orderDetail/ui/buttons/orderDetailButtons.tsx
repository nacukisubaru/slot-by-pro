import { Flex } from 'shared/ui/flex';
import { FC, Fragment } from 'react';
import { useAppDispatch } from 'shared/lib/store';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import {
	getWaitingOrders,
	toCancelBooking,
	toWaitingList,
	useOrderInfo,
} from 'entities/orders';
import { ButtonContainer, Padding } from '../styles';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { OrderDetailButtonsProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { OrderDetailCancelConfirm } from './orderDetailCancelConfirm';
import { ModalProvider } from 'shared/ui/modal';
import { OrderDetailMainButton } from './orderDetailMainButton';
import { useLocation } from 'react-router-dom';

//TO DO доделать и исправить типизацию по компоненту
const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonText as any);

export const OrderDetailButtons: FC<OrderDetailButtonsProps> = (props) => {
	const dispatch = useAppDispatch();
	const { selectedId, close } = useOrderInfo();
	const { pathname } = useLocation();

	const {
		order,
		fetchData,
	} = props;

	const getDateParams = () => {
		const [todayStart, todayEnd] = getDateRangeFromToday(true);
		return {
			dt_start__gte: todayStart.toISOString(),
			dt_end__lte: todayEnd.toISOString(),
			page: 1,
		};
	};

	const dispatchToWaitingList = async () => {
		return await dispatch(toWaitingList({ id: selectedId }));
	};

	const cancelBook = async () => {
		return await dispatch(toCancelBooking({ id: selectedId }));
	};

	const handleSuccess = () => {
		dispatch(getWaitingOrders(getDateParams()));
		close();
		fetchAfterAction();
	};

	const fetchAfterAction = () => {
		if (pathname !== '/') {
			fetchData?.();
		}
	}

	return (
		<Fragment>
			{order && (
				<Padding>
					<ButtonContainer>
						<OrderDetailMainButton {...props} />
					</ButtonContainer>
					{order.status === "appointed" && (
						<Flex $justify="space-between">
							<ModalProvider>
								<OrderDetailCancelConfirm
									cancelBook={cancelBook}
									onSuccessFetchData={fetchData}
								/>
							</ModalProvider>

							<ActionButtonTextWithFeedback
								color="main"
								isFullWidth={true}
								onClick={dispatchToWaitingList}
								onSuccess={handleSuccess}
								
							>
								В лист ожидания
							</ActionButtonTextWithFeedback>

						</Flex>
					)}
				</Padding>
			)}
		</Fragment>
	);
};
