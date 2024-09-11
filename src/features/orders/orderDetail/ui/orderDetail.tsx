import { FC, useEffect } from 'react';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';

import { withPreloader } from 'shared/ui/spinner';

import { Panel } from 'shared/ui/panel';
import { useModal } from 'shared/lib/modal';
import {
	getOrder,
	getOrderVisit,
	OrderInfo,
	resetOrderDetail,
	selectOrderDetail,
	selectOrderLoader,
	selectOrdersError,
	selectOrderVisit,
	selectOrderVisitLoader,
	useOrderInfo,
} from 'entities/orders';
import { TopButtonsContainer } from './styles';
import { OrderDetailButtons } from './orderDetailButtons';
import { OrderDetailProps } from './types';

export const OrderDetail: FC<OrderDetailProps> = ({
	goToBookingBtn = false,
	fetchData,
	includeButtons = true,
	maxHeightPanel = '',
	includePenButton = true,
	includeContactInfo = true,
	includeCloseButton = true,
	orderIsVisit = false,
}) => {
	const OrderInfoWithLoader = withPreloader(OrderInfo);
	const { isOpen, selectedId, toggleOpen } = useOrderInfo();

	const orderDetail = useAppSelector(selectOrderDetail);
	const orderVisit = useAppSelector(selectOrderVisit);

	const isLoading = useAppSelector(selectOrderLoader);
	const isLoadingVisit = useAppSelector(selectOrderVisitLoader);
	const error = useAppSelector(selectOrdersError);

	const dispatch = useAppDispatch();
	const { openModal } = useModal();

	useEffect(() => {
		if (isOpen && selectedId) {
			if (orderIsVisit) {
				dispatch(getOrderVisit({ id: selectedId }));
			} else {
				dispatch(getOrder({ id: selectedId }));
			}
		} else {
			dispatch(resetOrderDetail());
		}
	}, [isOpen, selectedId, orderIsVisit, dispatch]);

	return (
		<Panel isOpen={isOpen} mediaHeight={true} maxHeight={maxHeightPanel}>
			<TopButtonsContainer>
				{includePenButton && <PenIconButton onClick={openModal} />}
				{includeCloseButton && <CloseIconButton onClick={toggleOpen} />}
			</TopButtonsContainer>

			<OrderInfoWithLoader
				order={orderIsVisit ? orderVisit : orderDetail}
				includeContactInfo={includeContactInfo}
				isLoading={orderIsVisit ? isLoadingVisit : isLoading}
				error={error}
			/>

			{includeButtons && (
				<OrderDetailButtons
					order={orderIsVisit ? orderVisit : orderDetail}
					goToBookingBtn={goToBookingBtn}
					fetchData={fetchData}
				/>
			)}
		</Panel>
	);
};
