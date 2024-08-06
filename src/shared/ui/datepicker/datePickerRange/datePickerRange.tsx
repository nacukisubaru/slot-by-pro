import { FC } from "react";
import { useDatePicker } from "shared/lib/datepicker";
import { InputText } from "shared/ui/Inputs/Input";
import { InputWrapper } from "./styles";
import { CalendarDatePicker } from "../calendarDatePicker/calendarDatePicker";
import { DatePickerRangeProps } from "shared/types";
import { formatDateToDaysRangeStr } from "shared/lib/datepicker/dateHelper";

export const DatePickerRange: FC<DatePickerRangeProps> = ({selectRange}) => {
    const { 
        daysRange, 
        isOpenCalendar,
        openCalendar, 
        selectDaysRangeAndCloseCalendar 
    } = useDatePicker({selectRange});

    return (
        <>
            <InputWrapper onClick={openCalendar}>
                <InputText
                    role="date-input"
                    value={formatDateToDaysRangeStr(daysRange)}
                    $width="285px"
                    $padding="0 0 0 10px"
                    $fontSize="15px"
                    $cursorPointer={true}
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