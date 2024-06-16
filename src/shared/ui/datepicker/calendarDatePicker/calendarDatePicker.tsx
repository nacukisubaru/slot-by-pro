import { DayPicker, DaySelectionMode } from "react-day-picker"
import { CalendarWrapper } from "../datePickerInput/styles"
import { FC } from "react"
import { TDay, TDaysRange } from "shared/types"
import { ru } from "date-fns/locale"

interface CalendarDatePickerProps {
    isOpenCalendar?: boolean
    selectedRange?: TDaysRange
    selected?: TDay
    mode: DaySelectionMode | any
    onSelect?: (day: TDay) => void
    onSelectRange?: (days: TDaysRange) => void
    onMonthChange?: (day: TDay) => void
}

export const CalendarDatePicker: FC<CalendarDatePickerProps> = ({
    isOpenCalendar = false,
    selected,
    selectedRange,
    mode,
    onSelect,
    onSelectRange,
    onMonthChange
}) => {
    return (
        <CalendarWrapper $isOpenCalendar={isOpenCalendar}>
            {(selected || selectedRange) && mode === "single" ? (
                <DayPicker
                    mode="single"
                    selected={selected}
                    onSelect={onSelect}
                    locale={ru}
                    month={selected}
                    onMonthChange={onMonthChange}
                />
            ): (
                <DayPicker
                    mode="range"
                    selected={selectedRange}
                    onSelect={onSelectRange}
                    locale={ru}
                />
            )}
            
        </CalendarWrapper>
    )
}