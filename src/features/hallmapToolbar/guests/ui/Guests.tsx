import {
	getOrdersByDateTime,
	getOrdersByVisit,
	getOrdersDelayed,
	selectOrders,
	selectOrdersByVisit,
	selectOrdersDelayed,
	selectOrdersError,
	selectOrdersLoader,
	selectQuanOrdersByStatus,
	selectQuanOrdersDelayed,
	useOrderInfo,
} from 'entities/orders';
import {
	GuestsPanel,
	GuestsCardsList,
	selectGuestsTab,
	setSelectedGuestsTab,
	TGuestsTab,
} from 'entities/toolbar/guests';
import { Timebar } from 'features/hallmapToolbar/timebar';
import { useEffect, useRef, useState } from 'react';
import { FULL_SLOT, MAIN_COLOR } from 'shared/consts/styleValues';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { SmallCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';
import { Flex } from 'shared/ui/flex';
import { Tab, TabPanel, Tabs } from 'shared/ui/tabs';
import { TabContainer, TabCounter } from './styles';
import { withPreloader } from 'shared/ui/spinner';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';

const GuestsCardsListWithPreloader = withPreloader(GuestsCardsList);

export const Guests = () => {
	const orders = useAppSelector(selectOrders);
	const ordersDelayed = useAppSelector(selectOrdersDelayed);
	const ordersByVisit = useAppSelector(selectOrdersByVisit);
	const currentTab = useAppSelector(selectGuestsTab);
	const quanOrdersByStatus = useAppSelector(selectQuanOrdersByStatus);
	const quanOrders = useAppSelector(selectQuanOrdersDelayed);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const error = useAppSelector(selectOrdersError);
	const isLoading = useAppSelector(selectOrdersLoader);
	const dispatch = useAppDispatch();
	const { toggleOpen, setSelectedId, isOpen } = useOrderInfo();
	const [isGuestsInit, setGuestsInit] = useState(false);

	const selectTab = (selectedTab: TGuestsTab | any) => {
		dispatch(setSelectedGuestsTab({ selectedTab }));

		switch (selectedTab) {
			case 'Опаздывают':
				dispatch(getOrdersDelayed({}));
				break;
			case 'Зал':
				dispatch(getOrdersByVisit({}));
				break;
		}
	};

	const select = (selectedId: number) => {
		toggleOpen();
		setSelectedId(selectedId);
	};

	useEffect(() => {
		if (isGuestsInit) {
			dispatch(getOrdersDelayed({}));
		}
		setGuestsInit(true);
	}, [isGuestsInit, dispatch]);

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
									<SmallCircleButton color={FULL_SLOT} />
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
									{quanOrdersByStatus}
								</SmallCircleButton>
							</TabCounter>
						</TabContainer>

						<Tab
							value="Зал"
							currentTab={currentTab}
							onClick={selectTab}
						>
							<Flex $gap="10px">Зал</Flex>
						</Tab>
					</Tabs>

					<TabPanel value="Опаздывают" state={currentTab}>
						<GuestsCardsListWithPreloader
							orders={ordersDelayed}
							select={select}
							isLoading={isLoading}
							error={error}
						/>
					</TabPanel>

					<TabPanel value="Ожидание" state={currentTab}>
						<Timebar />
						<GuestsCardsListWithPreloader
							orders={orders}
							select={select}
							isLoading={isLoading}
							error={error}
						/>
					</TabPanel>

					<TabPanel value="Зал" state={currentTab}>
						<GuestsCardsListWithPreloader
							orders={ordersByVisit}
							select={select}
							isLoading={isLoading}
							error={error}
						/>
					</TabPanel>
				</GuestsPanel>
			)}
		</>
	);
};
