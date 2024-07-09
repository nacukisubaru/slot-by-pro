import { getOrdersByDateTime, getOrdersByStatus, getOrdersDelayed, selectOrders, selectOrdersDelayed, selectQuanOrdersByStatus, selectQuanOrdersDelayed } from "entities/orders";
import { GuestsPanel, selectGuestsTab, setSelectedGuestsTab, TGuestsTab } from "entities/toolbar/guests";
import { GuestsCardsList } from "entities/toolbar/guests/ui/GuestsCardsList";
import { selectOpenedTimeslots, TimeslotMapItem } from "entities/toolbar/timeslots";
import { Timebar } from "features/hallmapToolbar/timebar";
import { useEffect, useState } from "react";
import { FULL_SLOT, MAIN_COLOR } from "shared/consts/styleValues";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { SmallCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { Flex } from "shared/ui/flex";
import { Tab, TabPanel, Tabs } from "shared/ui/tabs";

export const Guests = () => {
    const orders = useAppSelector(selectOrders);
    const currentTab = useAppSelector(selectGuestsTab);
    const openedTimeslots = useAppSelector(selectOpenedTimeslots);
    const ordersDelayed = useAppSelector(selectOrdersDelayed);
    const quanOrdersByStatus = useAppSelector(selectQuanOrdersByStatus);
    const quanOrders = useAppSelector(selectQuanOrdersDelayed);
    const dispatch = useAppDispatch();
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
                dispatch(getOrdersByStatus({status: 'visit_started'}))
            break;
            default:
                dispatch(getOrdersDelayed());
            break;
          }
    }

    useEffect(() => {
        if (isGuestsInit) {
            dispatch(getOrdersDelayed());
        }
        setGuestsInit(true);
    }, [isGuestsInit]);

    return (
        <GuestsPanel>
            <Tabs styles={{tabwrapperMargin: currentTab === "Ожидание" ? '0' : '25px' }}>
                <Tab
                    value='Опаздывают'
                    currentTab={currentTab}
                    onClick={selectTab}
                >
                    <Flex $gap="10px" $cursor="pointer">
                        <div>Опаздывают</div>
                        {quanOrders > 0 && (
                            <SmallCircleButton color={FULL_SLOT} />
                        )}
                    </Flex>
                </Tab>
                <Tab value='Ожидание' currentTab={currentTab} onClick={selectTab}>
                    <Flex $gap="10px" $cursor="pointer">
                        Ожидание
                        <SmallCircleButton color={MAIN_COLOR}>{quanOrdersByStatus}</SmallCircleButton>
                    </Flex>
                </Tab>

                <Tab value='Зал' currentTab={currentTab} onClick={selectTab}>
                    <Flex $gap="10px">
                        Зал
                    </Flex>
                </Tab>
            </Tabs>

            <TabPanel value='Опаздывают' state={currentTab}>
                <GuestsCardsList orders={ordersDelayed} buttonCallback={selectTab} />
            </TabPanel>

            <TabPanel value='Ожидание' state={currentTab}>
                <Timebar callback={getWaitingGuests} />
                <GuestsCardsList orders={orders} buttonCallback={selectTab} />
            </TabPanel>
            <TabPanel value='Зал' state={currentTab}>
                <GuestsCardsList orders={orders} showButton={false} />
            </TabPanel>
        </GuestsPanel>
    );
}