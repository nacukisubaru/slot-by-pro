import { FC, useEffect, useMemo } from 'react';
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
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';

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
		}
	}, [isOpen, selectedId, orderIsVisit, dispatch]);

	const close = () => {
		toggleOpen();
		dispatch(resetOrderDetail());
	};

	const order = useMemo(
		() => (orderIsVisit ? orderVisit : orderDetail),
		[orderIsVisit, orderVisit, orderDetail],
	);
	const loadingState = useMemo(
		() => (orderIsVisit ? isLoadingVisit : isLoading),
		[orderIsVisit, isLoadingVisit, isLoading],
	);

	return (
		<ModalProvider>
			<PersonModalCard />
			<Panel
				isOpen={isOpen}
				mediaHeight={true}
				maxHeight={maxHeightPanel}
			>
				<TopButtonsContainer>
					{includePenButton && <PenIconButton onClick={openModal} />}
					{includeCloseButton && <CloseIconButton onClick={close} />}
				</TopButtonsContainer>

				<OrderInfoWithLoader
					order={order}
					includeContactInfo={includeContactInfo}
					isLoading={loadingState}
					error={error}
				/>

				{includeButtons && (
					<OrderDetailButtons
						order={order}
						goToBookingBtn={goToBookingBtn}
						fetchData={fetchData}
					/>
				)}
			</Panel>
		</ModalProvider>
	);
};
