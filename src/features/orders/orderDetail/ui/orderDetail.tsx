import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { Flex } from 'shared/ui/flex';
import { useEffect } from 'react';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';

import { withPreloader } from 'shared/ui/spinner';

import { Panel } from 'shared/ui/panel';
import { useModal } from 'shared/lib/modal';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import {
	getOrder,
	OrderInfo,
	resetOrderDetail,
	selectOrderDetail,
	selectOrderLoader,
	selectOrdersError,
	toEndVisitOrder,
	toStartVisitForOrder,
	toWaitingList,
	useOrderInfo,
} from 'entities/orders';
import {
	ButtonContainer,
	ButtonsContainer,
	TopButtonsContainer,
} from './styles';

export const OrderDetail = () => {
	const OrderInfoWithLoader = withPreloader(OrderInfo);
	const { isOpen, selectedId, toggleOpen } = useOrderInfo();

	const orderDetail = useAppSelector(selectOrderDetail);
	const isLoading = useAppSelector(selectOrderLoader);
	const error = useAppSelector(selectOrdersError);

	const dispatch = useAppDispatch();
	const { openModal } = useModal();

	const accomodateGuest = async () => {
		if (selectedId) {
			await dispatch(toStartVisitForOrder({ id: selectedId }));
		}
	};

	const seeOffGuest = async () => {
		if (selectedId) {
			await dispatch(toEndVisitOrder({ id: selectedId }));
		}
	};

	const dispatchToWaitingList = () => {
		dispatch(toWaitingList({ id: selectedId }));
	};

	useEffect(() => {
		if (isOpen && selectedId) {
			dispatch(getOrder({ id: selectedId }));
		} else {
			dispatch(resetOrderDetail());
		}
	}, [isOpen, selectedId, dispatch]);

	return (
		<Panel isOpen={isOpen} mediaHeight={true}>
			<TopButtonsContainer>
				<PenIconButton onClick={openModal} />
				<CloseIconButton onClick={toggleOpen} />
			</TopButtonsContainer>

			<OrderInfoWithLoader
				order={orderDetail}
				isLoading={isLoading}
				error={error}
			/>

			<ButtonsContainer>
				<ButtonContainer>
					{orderDetail?.status === "visit_started" ? (
						<ButtonContained
							isFullWidth={true}
							onClick={seeOffGuest}
						>
							Гости ушли
						</ButtonContained>
					) : (
						<ButtonContained
							isFullWidth={true}
							onClick={accomodateGuest}
						>
							Гости пришли
						</ButtonContained>
					)}

				</ButtonContainer>
				<Flex $justify="space-between">
					<ButtonText
						color="danger"
						isFullWidth={orderDetail?.status === 'waiting_list'}
					>
						Отменить бронь
					</ButtonText>
					{orderDetail?.status !== 'waiting_list' && (
						<ButtonText color="main" onClick={dispatchToWaitingList}>
							В лист ожидания
						</ButtonText>
					)}
				</Flex>
			</ButtonsContainer>
		</Panel>
	);
};
