import { FC, Fragment, ReactNode, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { withPreloader, WithPreloaderHOC } from 'shared/ui/spinner';
import { Panel } from 'shared/ui/panel';
import { useModal } from 'shared/lib/modal';
import {
	getOrder,
	getOrderVisit,
	OrderInfo,
	resetOrderDetail,
	selectOrderBookingData,
	selectOrderForBooking,
	selectOrderLoader,
	selectOrdersError,
	selectOrderVisitLoader,
	useOrderInfo,
} from 'entities/orders';
import { OrderDetailButtons } from '../buttons/orderDetailButtons';
import { OrderDetailProps } from '../types';
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';
import { OrderDetailHeader } from './orderDetailHeader';
import { MAIN_BG_COLOR } from 'shared/consts';

export const OrderDetail: FC<OrderDetailProps> = ({
	goToBookingBtn = false,
	fetchData,
	includeButtons = true,
	maxHeightPanel = '',
	includePenButton = true,
	includeContactInfo = true,
	includeCloseButton = true,
	orderIsVisit = false,
	title,
	infoTitle = 'Детали бронирования',
	softDesign = false,
}) => {
	interface Component extends WithPreloaderHOC {children: ReactNode};
	const FragmentWithLoader: FC<Component> = withPreloader(Fragment);
	
	const { isOpen, selectedId, close } = useOrderInfo();

	const order = useAppSelector(selectOrderForBooking);
	const orderBookingData = useAppSelector(selectOrderBookingData);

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

	useEffect(() => {
		if (orderBookingData && !orderBookingData.dt_start) {
			close();
		}
	}, [orderBookingData]);

	const closeDetail = () => {
		close();
		dispatch(resetOrderDetail());
	};

	const loadingState = useMemo(
		() => (orderIsVisit ? isLoadingVisit : isLoading),
		[orderIsVisit, isLoadingVisit, isLoading],
	);

	return (
		
		<Panel
			isOpen={isOpen}
			mediaHeight={true}
			maxHeight={maxHeightPanel}
			includePadding={false}
			background={softDesign ? MAIN_BG_COLOR : undefined}
			roundedBorders={softDesign}
		>
			<FragmentWithLoader
				isLoading={loadingState}
				error={error}
			>
				<OrderDetailHeader
					includeCloseButton={includeCloseButton}
					includePenButton={includePenButton}
					open={openModal}
					close={closeDetail}
					title={title}
					roundedBorders={softDesign}
				/>
				
				<ModalProvider>
					<PersonModalCard />
					<OrderInfo
						order={order}
						includeContactInfo={includeContactInfo}
						title={infoTitle}
					/>
				</ModalProvider>
				
				{includeButtons && (
					<OrderDetailButtons
						order={order}
						goToBookingBtn={goToBookingBtn}
						fetchData={fetchData}
					/>
				)}
			</FragmentWithLoader>
		</Panel>
	);
};
