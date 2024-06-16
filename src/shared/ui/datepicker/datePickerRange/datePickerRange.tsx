import { DayPicker } from "react-day-picker";
import { useState } from "react";
import { ru } from "date-fns/locale";
import { useDatePicker } from "shared/lib/datepicker";

export const DatePickerRange = () => {
    const {range, setRange, selectDayAndCloseCalendar} = useDatePicker();
    
    return (
        <DayPicker
            mode="range"
            selected={range}
            onSelect={setRange}
          //  onSelect={selectDayAndCloseCalendar}
            locale={ru}
        />
    );
}