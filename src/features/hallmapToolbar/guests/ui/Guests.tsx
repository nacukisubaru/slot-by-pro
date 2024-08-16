import {
    getOrdersByDateTime, getOrdersByVisit, getOrdersDelayed,
    selectOrders, selectOrdersByVisit, selectOrdersDelayed,
    selectOrdersError, selectOrdersLoader, selectQuanOrdersByStatus,
    selectQuanOrdersDelayed, useOrderInfo
} from "entities/orders";
import { GuestsPanel, GuestsCardsList, selectGuestsTab, setSelectedGuestsTab, TGuestsTab } from "entities/toolbar/guests";
import { selectOpenedTimeslots, TimeslotMapItem } from "entities/toolbar/timeslots";
import { Timebar } from "features/hallmapToolbar/timebar";
import { useEffect, useState } from "react";
import { FULL_SLOT, MAIN_COLOR } from "shared/consts/styleValues";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { SmallCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { Flex } from "shared/ui/flex";
import { Tab, TabPanel, Tabs } from "shared/ui/tabs";
import { TabContainer, TabCounter } from "./styles";
import { withPreloader } from "shared/ui/spinner";

const GuestsCardsListWithPreloader = withPreloader(GuestsCardsList);

export const Guests = () => {
    const orders = useAppSelector(selectOrders);
    const ordersDelayed = useAppSelector(selectOrdersDelayed);
    const ordersByVisit = useAppSelector(selectOrdersByVisit);
    const currentTab = useAppSelector(selectGuestsTab);
    const openedTimeslots = useAppSelector(selectOpenedTimeslots);
    const quanOrdersByStatus = useAppSelector(selectQuanOrdersByStatus);
    const quanOrders = useAppSelector(selectQuanOrdersDelayed);
    const error = useAppSelector(selectOrdersError);
    const isLoading = useAppSelector(selectOrdersLoader);
    const dispatch = useAppDispatch();
    const { toggleOpen, setSelectedId, isOpen } = useOrderInfo();
    const [isGuestsInit, setGuestsInit] = useState(false);

    const getWaitingGuests = (timeslot: TimeslotMapItem) => {
        if (timeslot) {
            const dt_start = timeslot.dt_start;
            if (dt_start) {
                dispatch(getOrdersByDateTime({ dt_start }));
            }
        }
    }

    const selectTab = (selectedTab: TGuestsTab | any) => {
        dispatch(setSelectedGuestsTab({ selectedTab }));

        switch (selectedTab) {
            case 'Опаздывают':
                dispatch(getOrdersDelayed());
                break;
            case 'Ожидание':
                getWaitingGuests(openedTimeslots[0]);
                break;
            case 'Зал':
                dispatch(getOrdersByVisit());
                break;
            default:
                dispatch(getOrdersDelayed());
                break;
        }
    }

    const select = (selectedId: number) => {
        toggleOpen();
        setSelectedId(selectedId);
    }

    useEffect(() => {
        if (isGuestsInit) {
            dispatch(getOrdersDelayed());
        }
        setGuestsInit(true);
    }, [isGuestsInit, dispatch]);

    return (
        <>
            {!isOpen && (
                <GuestsPanel>
                    <Tabs>
                        <TabContainer>
                            <Tab
                                value='Опаздывают'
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
                            <Tab value='Ожидание' currentTab={currentTab} onClick={selectTab}>
                                Ожидание
                            </Tab>
                            <TabCounter>
                                <SmallCircleButton color={MAIN_COLOR}>{quanOrdersByStatus}</SmallCircleButton>
                            </TabCounter>
                        </TabContainer>

                        <Tab value='Зал' currentTab={currentTab} onClick={selectTab}>
                            <Flex $gap="10px">
                                Зал
                            </Flex>
                        </Tab>
                    </Tabs>

                    <TabPanel value='Опаздывают' state={currentTab}>
                        <GuestsCardsListWithPreloader orders={ordersDelayed} select={select} isLoading={isLoading} error={error} />
                    </TabPanel>

                    <TabPanel value='Ожидание' state={currentTab}>
                        <Timebar />
                        <GuestsCardsListWithPreloader orders={orders} select={select} isLoading={isLoading} error={error} />
                    </TabPanel>

                    <TabPanel value='Зал' state={currentTab}>
                        <GuestsCardsListWithPreloader orders={ordersByVisit} select={select} isLoading={isLoading} error={error} />
                    </TabPanel>
                </GuestsPanel>
            )}
        </>
    );
}