import { Header } from 'widgets/header';
import { FC, ReactNode, useCallback, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { authorize } from 'entities/user/auth';
import { ModalProvider } from 'shared/ui/modal';
import { Booking } from 'widgets/booking';
import { getWaitingOrders, OrderInfoProvider } from 'entities/orders';
import {
	getTagsForOrder,
	getTagsForPerson,
	selectTagsForOrder,
	selectTagsForPerson,
} from 'entities/tags';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { useLocation } from 'react-router-dom';
import { usePaginationFilter } from 'shared/lib/pagination';

import { getTimeslots } from 'entities/toolbar/timeslots';
import { formatWithLocale } from 'shared/lib/datepicker';

interface DashboardContainer {
	children: ReactNode;
	usePaginationFetchInBooking?: boolean;
	fetchTimeslotsOnInit?: boolean;
}

export const DashboardContainer: FC<DashboardContainer> = ({
	children,
	usePaginationFetchInBooking = false,
	fetchTimeslotsOnInit = true,
}) => {
	const dispatch = useAppDispatch();
	const tagsForOrder = useAppSelector(selectTagsForOrder);
	const tagsForPerson = useAppSelector(selectTagsForPerson);
	const { pathname } = useLocation();

	const prevTagsForOrder = useRef<typeof tagsForOrder | null>(null);
	const prevTagsForPerson = useRef<typeof tagsForPerson | null>(null);
	const isWaitingListCalled = useRef(false);
	const isCalledFetchTimeslots = useRef(false);

	const paginationFilter = usePaginationFilter();

	const getOrdersByCurrentDate = useCallback(async () => {
		if (pathname !== '/waiting-list') {
			const [today, dayAfterTomorrow] = getDateRangeFromToday(true);
			dispatch(
				getWaitingOrders({
					dt_start__gte: today.toISOString(),
					dt_end__lte: dayAfterTomorrow.toISOString(),
					page: 1,
				}),
			);
		}
	}, [pathname, dispatch]);

	useEffect(() => {
		if (!localStorage.getItem('access')) {
			dispatch(authorize({ username: 'admin', password: 'admin' }));
		}
	}, [dispatch]);

	useEffect(() => {
		if (
			!tagsForPerson.length &&
			prevTagsForPerson.current !== tagsForPerson
		) {
			dispatch(getTagsForPerson());
		}

		if (!tagsForOrder.length && prevTagsForOrder.current !== tagsForOrder) {
			dispatch(getTagsForOrder());
		}

		prevTagsForOrder.current = tagsForOrder;
		prevTagsForPerson.current = tagsForPerson;
	}, [
		dispatch,
		prevTagsForOrder,
		prevTagsForPerson,
		tagsForOrder,
		tagsForPerson,
	]);

	useEffect(() => {
		if (fetchTimeslotsOnInit && !isCalledFetchTimeslots.current) {
			dispatch(
				getTimeslots({
					date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd'),
				}),
			);
			isCalledFetchTimeslots.current = true;
		}
	}, [dispatch, fetchTimeslotsOnInit, isCalledFetchTimeslots]);

	useEffect(() => {
		if (!isWaitingListCalled.current) {
			getOrdersByCurrentDate();
			isWaitingListCalled.current = true;
		}
	}, [getOrdersByCurrentDate]);

	return (
		<ModalProvider>
			<Header />
			<OrderInfoProvider>
				{children}
				<Booking
					fetchDataAfterBooking={
						usePaginationFetchInBooking
							? paginationFilter?.fetchDataWithDispatch
							: undefined
					}
				/>
			</OrderInfoProvider>
		</ModalProvider>
	);
};
