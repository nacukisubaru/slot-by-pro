import { GuestsPanel } from "entities/toolbar/guests";
import { GuestsCard } from "entities/toolbar/guests/ui/GuestCard";
import { useState } from "react";
import { SmallCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { Flex } from "shared/ui/flex";
import { Tab, TabPanel, Tabs } from "shared/ui/tabs";

export const Guests = () => {
    const [currentTab, setCurrentTab] = useState<number | string>('Опаздывают');

    return (
        <GuestsPanel>
            <Tabs>
                <Tab
                    value='Опаздывают' 
                    currentTab={currentTab} 
                    onClick={setCurrentTab}
                >
                    <Flex $gap="10px">
                        <div>test1</div>
                        <SmallCircleButton onClick={() =>{}} >6</SmallCircleButton>
                    </Flex>
                </Tab>
                <Tab value='Ожидание' currentTab={currentTab} onClick={setCurrentTab}>
                    <Flex $gap="10px">
                        test2
                        <SmallCircleButton color="#BBBBBB" onClick={() =>{}} >2</SmallCircleButton>
                    </Flex>
                </Tab>
            </Tabs>

            <TabPanel value='Опаздывают' state={currentTab}>
                <GuestsCard 
                    guestName={"Тест тестович"} 
                    guestVisit={{ visitStart: '12:00', visitEnd: '12:30' }} 
                    guestQuantity={2} tableName={"101"} 
                />
                <GuestsCard guestName={"Кек кекович"} guestVisit={{ visitStart: '12:35', visitEnd: '12:45' }} guestQuantity={2} tableName={"102"} />
            </TabPanel>

            <TabPanel value='Ожидание' state={currentTab}>
                <GuestsCard guestName={"Тест тестович"} guestVisit={{ visitStart: '12:00', visitEnd: '12:30' }} guestQuantity={2} tableName={"101"} />
            </TabPanel>
        </GuestsPanel>
    );
}