import {
	getOrdersByDateTime,
	getOrdersByVisit,
	getOrdersDelayed,
	selectLoadedTable,
	selectQuanOrdersByStatus,
	selectQuanOrdersDelayed,
	useOrderInfo,
} from 'entities/orders';
import {
	GuestsPanel,
	selectGuestsTab,
	setSelectedGuestsTab,
	TGuestsTab,
} from 'entities/toolbar/guests';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FULL_SLOT, MAIN_COLOR } from 'shared/consts/styleValues';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { SmallCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';
import { Tab, TabPanel, Tabs } from 'shared/ui/tabs';
import { TabContainer, TabCounter } from './styles';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { GuestsWaiting } from './tabs/GuestsWaiting';
import { GuestsDelayed } from './tabs/GuestsDelayed';
import { GuestsVisited } from './tabs/GuestsVisited';
import { selectOrdersDelayedLoader, selectOrdersLoader, selectQuanOrdersTable } from 'entities/orders/model/selectors';
import { Preloader } from 'shared/ui/spinner';

export const Guests = () => {
	const currentTab = useAppSelector(selectGuestsTab);
	const quanOrdersByStatus = useAppSelector(selectQuanOrdersByStatus);
	const quanOrdersTable = useAppSelector(selectQuanOrdersTable);
	const quanOrders = useAppSelector(selectQuanOrdersDelayed);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const loadedTable = useAppSelector(selectLoadedTable);
	const isLoading = useAppSelector(selectOrdersLoader);
	const isDelayedLoading = useAppSelector(selectOrdersDelayedLoader);
	const dispatch = useAppDispatch();
	const { toggleOpen, setSelectedId, isOpen, close } = useOrderInfo();
	const [isGuestsInit, setGuestsInit] = useState(false);
	const [intervalDelayedId, setIntervalDelayedId] = useState<
		NodeJS.Timeout | undefined
	>();

	const setDelayOnInterval = useCallback(() => {
		const intervalId = setInterval(() => {
			dispatch(getOrdersDelayed({}));
		}, 30000);
		setIntervalDelayedId(intervalId);
		return intervalId;
	}, [dispatch]);

	const selectTab = (selectedTab: TGuestsTab | any) => {
		dispatch(setSelectedGuestsTab({ selectedTab }));

		switch (selectedTab) {
			case 'Опаздывают':
				setDelayOnInterval();
				dispatch(getOrdersDelayed({}));
				break;
			case 'Зал':
				dispatch(getOrdersByVisit({}));
				clearInterval(intervalDelayedId);
				break;
			case 'Ожидание':
				clearInterval(intervalDelayedId);
		}
	};

	const select = (selectedId: number) => {
		toggleOpen();
		setSelectedId(selectedId);
	};

	const count = useMemo(() => {
		if (isLoading) {
			return null;
		}

		return loadedTable
			? quanOrdersTable
			: quanOrdersByStatus
	}, [isLoading, loadedTable, quanOrdersTable, quanOrdersByStatus])

	useEffect(() => {
		if (isGuestsInit) {
			dispatch(getOrdersDelayed({}));
			const intervalId = setDelayOnInterval();

			return () => {
				clearInterval(intervalId);
			};
		}
		setGuestsInit(true);
	}, [isGuestsInit, dispatch, setDelayOnInterval]);

	useEffect(() => {
		close();
	}, [loadedTable, close]);

	const guestsIsLoaded = useRef(false);

	useEffect(() => {
		if (
			selectedTimeslot &&
			currentTab !== 'Ожидание' &&
			!guestsIsLoaded.current
		) {
			dispatch(
				getOrdersByDateTime({
					dt_start: selectedTimeslot?.dt_start,
					status: 'appointed',
				}),
			);

			guestsIsLoaded.current = true;
		}
	}, [dispatch, selectedTimeslot, currentTab]);

	return (
		<>
			{!isOpen && (
				<GuestsPanel>
					<Tabs>
						<TabContainer>
							<Tab
								value="Опаздывают"
								currentTab={currentTab}
								onClick={selectTab}
							>
								Опаздывают
							</Tab>
							{quanOrders > 0 && (
								<TabCounter $left="127px">
									<SmallCircleButton color={FULL_SLOT}>
										{isDelayedLoading && <Preloader $borderTopColor="#fff" $width="8px" $height="8px" />}
									</SmallCircleButton>
								</TabCounter>
							)}
						</TabContainer>

						<TabContainer>
							<Tab
								value="Ожидание"
								currentTab={currentTab}
								onClick={selectTab}
							>
								Ожидание
							</Tab>
							<TabCounter>
								<SmallCircleButton color={MAIN_COLOR}>
									{isLoading && <Preloader $borderTopColor="#fff" $width="8px" $height="8px" />}
									{count}
								</SmallCircleButton>
							</TabCounter>
						</TabContainer>

						<TabContainer>
							<Tab
								value="Зал"
								currentTab={currentTab}
								onClick={selectTab}
							>
								Зал
							</Tab>
						</TabContainer>
					</Tabs>

					<TabPanel value="Опаздывают" state={currentTab}>
						<GuestsDelayed select={select} />
					</TabPanel>

					<TabPanel value="Ожидание" state={currentTab}>
						<GuestsWaiting select={select} />
					</TabPanel>

					<TabPanel value="Зал" state={currentTab}>
						<GuestsVisited select={select} />
					</TabPanel>
				</GuestsPanel>
			)}
		</>
	);
};
