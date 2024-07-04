import { getOrdersByDateTime, getOrdersByStatus, selectOrders } from "entities/orders";
import { GuestsPanel, selectGuestsTab, setSelectedGuestsTab, TGuestsTab } from "entities/toolbar/guests";
import { GuestsCard } from "entities/toolbar/guests/ui/GuestCard";
import { GuestsCardsList } from "entities/toolbar/guests/ui/GuestsCardsList";
import { selectOpenedTimeslots } from "entities/toolbar/timeslots";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { SmallCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { Flex } from "shared/ui/flex";
import { Tab, TabPanel, Tabs } from "shared/ui/tabs";

export const Guests = () => {
    const orders = useAppSelector(selectOrders);
    const currentTab = useAppSelector(selectGuestsTab);
    const openedTimeslots = useAppSelector(selectOpenedTimeslots);
    const dispatch = useAppDispatch();

    const getWaitingGuests = () => {
        if (openedTimeslots.length) {
            const dt_start__lte = openedTimeslots[0].dt_start;
            if (dt_start__lte) {
                console.log({dt_start__lte})
                dispatch(getOrdersByDateTime({ dt_start__lte }));
            }
        }
    }


    const selectTab = (selectedTab: TGuestsTab | any) => {
        dispatch(setSelectedGuestsTab({ selectedTab }));
        
        switch (selectedTab) {
            case 'Опаздывают':
    
              break;
            case 'Ожидание':
                getWaitingGuests();
            break;
            case 'Зал':
                dispatch(getOrdersByStatus({status: 'visit_started'}))
            break;
            default:
            
              break;
          }
        

        //getOrdersByStatus
    }

    return (
        <GuestsPanel>
            <Tabs>
                <Tab
                    value='Опаздывают'
                    currentTab={currentTab}
                    onClick={selectTab}
                >
                    <Flex $gap="10px">
                        <div>Опаздывают</div>
                        <SmallCircleButton onClick={() => { }} >6</SmallCircleButton>
                    </Flex>
                </Tab>
                <Tab value='Ожидание' currentTab={currentTab} onClick={selectTab}>
                    <Flex $gap="10px">
                        Ожидание
                        <SmallCircleButton color="#BBBBBB" onClick={() => { }} >2</SmallCircleButton>
                    </Flex>
                </Tab>

                <Tab value='Зал' currentTab={currentTab} onClick={selectTab}>
                    <Flex $gap="10px">
                        Зал
                        <SmallCircleButton color="#BBBBBB" onClick={() => { }} >2</SmallCircleButton>
                    </Flex>
                </Tab>
            </Tabs>

            <TabPanel value='Опаздывают' state={currentTab}>
                <GuestsCard guestName={"Тест тестович"} guestVisit={{ visitStart: '12:00', visitEnd: '12:30' }} guestQuantity={2} tableName={"101"} />

            </TabPanel>

            <TabPanel value='Ожидание' state={currentTab}>
                <GuestsCardsList orders={orders} />
            </TabPanel>
            <TabPanel value='Зал' state={currentTab}>
                <GuestsCardsList orders={orders} />
            </TabPanel>
        </GuestsPanel>
    );
}