import { useDatePicker } from "shared/lib/datepicker";
import { Input } from "shared/ui/Inputs/Input";
import { InputWrapper } from "./styles";
import { CalendarDatePicker } from "../calendarDatePicker/calendarDatePicker";
import { DatePickerRangeProps } from "shared/types";
import { FC } from "react";

export const DatePickerRange: FC<DatePickerRangeProps> = ({selectRange}) => {
    const { 
        daysRange, 
        daysRangeByFormat, 
        isOpenCalendar,
        openCalendar, 
        selectDaysRangeAndCloseCalendar 
    } = useDatePicker({selectRange});

    return (
        <>
            <InputWrapper onClick={openCalendar}>
                <Input
                    role="date-input"
                    value={daysRangeByFormat}
                    width="285px"
                    padding="0 0 0 10px"
                    fontSize="15px"
                    $cursorPointer
                    readOnly
                />
            </InputWrapper>
            <CalendarDatePicker
                mode="range"
                selectedRange={daysRange}
                onSelectRange={selectDaysRangeAndCloseCalendar}
                isOpenCalendar={isOpenCalendar}
            />
        </>
    );
}