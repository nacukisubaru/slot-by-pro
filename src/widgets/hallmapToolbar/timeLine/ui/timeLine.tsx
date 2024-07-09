import { CurrentTimeSwitch, TimeslotsTool } from "features/hallmapToolbar";
import { SlotsContainer } from "./styles";
import { Flex } from "shared/ui/flex";
import { useRef } from "react";
import { DatePicker } from "features/hallmapToolbar/datePicker";
import { SelectDayFunction } from "features/hallmapToolbar/datePicker";

export const TimeLine = () => {
    const selectDayRef = useRef<SelectDayFunction>(()=>{});
    const changeDay = (date: Date) => {
        selectDayRef.current(date);
    }
  
    return (
        <SlotsContainer>
            <DatePicker selectDateRef={selectDayRef} />
            <Flex  $justify="center">
                <CurrentTimeSwitch switchTime={changeDay}/>
            </Flex>
            <TimeslotsTool changeDay={changeDay}/>
        </SlotsContainer>
    );
}