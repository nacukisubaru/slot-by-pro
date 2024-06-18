import { Container } from "./styles";
import { Flex } from "shared/ui/flex";
import { FC } from "react";
import { useDatePicker } from "shared/lib/datepicker";
import { DatePickerInputProps  } from "shared/types";
import { Input } from 'shared/ui/Inputs/Input';
import { CalendarDatePicker } from "../calendarDatePicker";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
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
                    position="absolute" top="1px" width="191px" height="29px">
                    <ArrowLeftIconButton onClick={prevDay}/>
                    <Flex role="date-text" alignItems="center" height="35px" onClick={openCalendar}>
                        {selectedDateByFormat}
                    </Flex>
                    <ArrowRightIconButton onClick={nextDay} />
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