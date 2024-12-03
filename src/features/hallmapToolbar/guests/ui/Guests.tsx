import {
	selectLoadedTable,
	useOrderInfo,
} from 'entities/orders';
import closeWhiteIcon from 'assets/icons/close-icon-white.svg';
import closeIcon from 'assets/icons/close-icon.svg';
import {
	GuestsPanel,
} from 'entities/toolbar/guests';
import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { GuestsList, GuestsTitle, RightIcon } from './styles';
import { selectOrdersByTable, selectOrdersDelayedNext, selectOrdersLoader, selectOrdersSearchNext, selectOrdersWaitingNext } from 'entities/orders/model/selectors';
import { Preloader } from 'shared/ui/spinner';
import { getOrdersNext } from 'entities/orders/model/ordersThunk';
import { GuestsWaitingNext } from './tabs/GuestsWaitingNext';
import { GuestsDelayedNext } from './tabs/GuestsDelayedNext';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { IconButton } from 'shared/ui/buttons/iconButtons/iconButton';
import { clearLoadedTable, updateOrdersSearchNext } from 'entities/orders/model/ordersSlice';
import { GuestsCard } from 'entities/toolbar/guests/ui/components/GuestCard';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { getResourcesState } from 'entities/hallmap';
import { useGetSlotsByDate } from 'features/hallmapToolbar/datePicker/lib/useGetSlotsByDate';

export const Guests = () => {
	const loadedTable = useAppSelector(selectLoadedTable);
	const isLoading = useAppSelector(selectOrdersLoader);
	const ordersByTable = useAppSelector(selectOrdersByTable);
	const dispatch = useAppDispatch();
	const { toggleOpen, setSelectedId, isOpen, close } = useOrderInfo();
	const { getSlotsByDate } = useGetSlotsByDate();
	const delayedNext = useAppSelector(selectOrdersDelayedNext);
	const waitingNext = useAppSelector(selectOrdersWaitingNext);
	const ordersSearch = useAppSelector(selectOrdersSearchNext);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const ordersInterval = useRef<any>();
	const slotsInterval = useRef<any>();
	const stateInterval = useRef<any>();

	const delayedNextFilteredOrders = delayedNext.filter(order => {
		if (ordersSearch?.trim()) {
			if (order?.person?.name?.toLowerCase().includes(ordersSearch?.toLowerCase()) || order?.person?.phone?.replace(/^\d/, '').toLowerCase().includes(ordersSearch?.toLowerCase())) {
				return true;
			}

			return false;
		}


		return true;
	})

	const waitingNextFilteredOrders = waitingNext?.map(timeGroup => {
		if (ordersSearch?.trim()) {
			return {
				...timeGroup,
				ordersList: timeGroup.ordersList.filter(order => {
					if (order?.person?.name?.toLowerCase().includes(ordersSearch?.toLowerCase()) || order?.person?.phone?.replace(/^\d/, '').toLowerCase().includes(ordersSearch?.toLowerCase())) {
						return true;
					}

					return false;
				})
			};
		}


		return timeGroup;
	})

	const isEmptyDelayedNextOrders = !delayedNextFilteredOrders.length;
	const isEmptyWaitingNextOrders = !waitingNextFilteredOrders?.map(timeGroup => timeGroup.ordersList)?.flat()?.length;

	const isEmptyOrders = !waitingNext?.length && !delayedNext?.length;
	const isEmptySearchOrders = ordersSearch.trim() && isEmptyDelayedNextOrders && isEmptyWaitingNextOrders;
	const isSearchOrdersExists = ordersSearch.trim() && (!isEmptyDelayedNextOrders || !isEmptyWaitingNextOrders);

	const onClearSearch = () => {
		dispatch(updateOrdersSearchNext(''));
	}

	const onClearSelectedTable = () => {
		dispatch(clearLoadedTable());
		loadOrdersNext();
	}

	const select = (selectedId: number) => {
		toggleOpen();
		setSelectedId(selectedId);
	};

	const loadOrdersNext = useCallback(() => {
		dispatch(getOrdersNext({}));
	}, [dispatch])

	const loadState = useCallback(() => {
		dispatch(
			getResourcesState({ dt_requested: selectedTimeslot?.dt_start as string }),
		);
	}, [selectedTimeslot, dispatch])

	const loadSlots = useCallback(() => {
		getSlotsByDate(new Date());
	}, [getSlotsByDate])

	useEffect(() => {
		close();
		if (loadedTable) {
			clearInterval(ordersInterval.current);
			ordersInterval.current = null;
		}
	}, [loadedTable, close]);

	useEffect(() => {
		if (isOpen) {
			clearInterval(ordersInterval.current);
			ordersInterval.current = null;
		}
	}, [isOpen])

	useEffect(() => {
		if (!loadedTable && !isOpen) {
			ordersInterval.current = setInterval(loadOrdersNext, 5_000);
		}
		// eslint-disable-next-line
	}, [loadedTable, isOpen])

	useEffect(() => {
		if (ordersSearch.trim()) {
			close();
			dispatch(clearLoadedTable());
		}
	}, [ordersSearch, close, dispatch])

	useEffect(() => {
		clearInterval(stateInterval.current);
		stateInterval.current = setInterval(loadState, 5_000);
		// eslint-disable-next-line
	}, [selectedTimeslot])

	useEffect(() => {
		if (!isOpen) {
			clearInterval(stateInterval.current);
			clearInterval(slotsInterval.current);
			loadState();
			loadSlots();
			stateInterval.current = setInterval(loadState, 5_000);
			slotsInterval.current = setInterval(loadSlots, 5_000);
		}
		// eslint-disable-next-line
	}, [isOpen])


	useEffect(() => {
		loadOrdersNext();
		loadState();

		return () => {
			clearInterval(ordersInterval.current);
			ordersInterval.current = null;
			clearInterval(slotsInterval.current);
			slotsInterval.current = null;
			clearInterval(stateInterval.current);
			stateInterval.current = null;
		};
		// eslint-disable-next-line
	}, [])

	return (
		<>
			{!isOpen && (
				<>
					{loadedTable ? (
						<GuestsPanel>
							<GuestsList>
								<GuestsTitle variant="main" fontSize={12}>СТОЛ {loadedTable} <RightIcon><IconButton onClick={onClearSelectedTable} iconSrc={closeWhiteIcon} styles={{ iconHeight: '10px' }} /></RightIcon></GuestsTitle>
								{ordersByTable.map(order => (
									<GuestsCard key={order.id} select={select} order={order} />
								))}
								{isLoading && (
									<Flex $justify="center" $height="100%" $alignItems="center">
										<Preloader />
									</Flex>
								)}
								{!ordersByTable.length && (
									<Flex $justify="center" $height="100%" $alignItems="center">
										<Typography mode={'large'}>Нет данных</Typography>
									</Flex>
								)}
							</GuestsList>
						</GuestsPanel>
					) : (
						<GuestsPanel>
							{isEmptyOrders && (
								<Flex $justify="center" $height="100%" $alignItems="center">
									<Typography mode={'large'}>Нет данных</Typography>
								</Flex>
							)}
							{!isEmptyOrders && (
								<GuestsList>
									{isSearchOrdersExists && (
										<GuestsTitle variant="main" fontSize={12}>НАЙДЕНО ПО ЗАПРОСУ: {ordersSearch} <RightIcon><IconButton onClick={onClearSearch} iconSrc={closeWhiteIcon} styles={{ iconHeight: '10px' }} /></RightIcon></GuestsTitle>
									)}
									{isEmptySearchOrders && (
										<Flex $justify="center" $height="100%" $alignItems="center" $padding="0 40px 0 0">
											<Typography mode="small" whiteSpace="break-spaces" wordBreak="break-all">НЕТ БРОНИРОВАНИЙ ПО ЗАПРОСУ: {ordersSearch}</Typography>
											<RightIcon><IconButton onClick={onClearSearch} iconSrc={closeIcon} styles={{ iconHeight: '10px' }} /></RightIcon>
										</Flex>
									)}
									<GuestsDelayedNext select={select} orders={delayedNextFilteredOrders} isEmpty={isEmptyDelayedNextOrders} />
									<GuestsWaitingNext select={select} orders={waitingNextFilteredOrders} isEmpty={isEmptyWaitingNextOrders} />
								</GuestsList>
							)}
						</GuestsPanel>
					)}
				</>
			)}
		</>
	);
};
