import { IconButton } from "shared/ui/buttons/iconButton";
import { DateInput, Container, CalendarWrapper } from "./styles";
import ContainerElementRight from "shared/assets/icons/arrow-right.svg";
import ContainerElementLeft from "shared/assets/icons/arrow-left.svg";
import { Flex } from "shared/ui/flex";
import { FC } from "react";
import { DayPicker } from 'react-day-picker';
import { ru } from "date-fns/locale";
import { useDatePicker } from "shared/lib/datepicker";
import "react-day-picker/dist/style.css";
import { DatePickerInputProps  } from "shared/types";

export const DatePickerInput: FC<DatePickerInputProps> = ({select, currentDate}) => {

    const {
        selectedDate, 
        selectedDateByFormat, 
        isOpenCalendar,
        openCalendar,
        selectDayAndCloseCalendar,
        selectDay,
        nextDay,
        prevDay
    } = useDatePicker();
  
    return (
        <Container>
            <Container>
                <DateInput />
                <Flex 
                    alignItems="center" 
                    justify="space-between" 
                    position="absolute" top="1px" width="195px" height="31px">
                    <IconButton iconSrc={ContainerElementLeft} onClick={prevDay}/>
                    <Flex alignItems="center" height="35px" onClick={openCalendar}>
                        {selectedDateByFormat}
                    </Flex>
                    <IconButton iconSrc={ContainerElementRight} onClick={nextDay}/>
                </Flex>
            </Container>
            <Container left="-16px">
                <CalendarWrapper $isOpenCalendar={isOpenCalendar}>
                    <DayPicker
                        mode="single"
                        selected={selectedDate}
                        onSelect={selectDayAndCloseCalendar}
                        locale={ru}
                        month={selectedDate}
                        onMonthChange={selectDay}
                    />
                </CalendarWrapper>
            </Container>
        </Container >
    );
}