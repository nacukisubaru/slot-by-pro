import { IconButton } from "shared/ui/buttons/iconButton";
import { Container } from "./styles";
import { Flex } from "shared/ui/flex";
import { FC } from "react";
import { useDatePicker } from "shared/lib/datepicker";
import { DatePickerInputProps  } from "shared/types";
import { Input } from 'shared/ui/Inputs/Input';
import { CalendarDatePicker } from "../calendarDatePicker";
import ContainerElementRight from "shared/assets/icons/arrow-right.svg";
import ContainerElementLeft from "shared/assets/icons/arrow-left.svg";
import "react-day-picker/dist/style.css";

export const DatePickerInput: FC<DatePickerInputProps> = ({select}) => {
    const {
        selectedDate, 
        selectedDateByFormat, 
        isOpenCalendar,
        openCalendar,
        selectDayAndCloseCalendar,
        selectDay,
        nextDay,
        prevDay
    } = useDatePicker({select});
  
    return (
        <Container>
            <Container>
                <Input width="190px" />
                <Flex 
                    alignItems="center" 
                    justify="space-between" 
                    position="absolute" top="1px" width="195px" height="29px">
                    <IconButton iconSrc={ContainerElementLeft} onClick={prevDay}/>
                    <Flex role="date-text" alignItems="center" height="35px" onClick={openCalendar}>
                        {selectedDateByFormat}
                    </Flex>
                    <IconButton iconSrc={ContainerElementRight} onClick={nextDay}/>
                </Flex>
            </Container>
            <Container left="-16px">
                <CalendarDatePicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={selectDayAndCloseCalendar}
                    onMonthChange={selectDay}
                    isOpenCalendar={isOpenCalendar}
                />
            </Container>
        </Container >
    );
}