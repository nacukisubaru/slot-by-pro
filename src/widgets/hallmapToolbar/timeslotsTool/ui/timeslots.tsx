import { getTimeslots } from "entities/hallmapToolbar/timeslots";
import { CurrentTimeSwitch, TimeslotsTool } from "features/hallmapToolbar";
import { useDatePicker } from "shared/lib/datepicker";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch } from "shared/lib/store";
import { DatePickerInput } from "shared/ui/datepicker";
import { Container, SlotsContainer } from "./styles";

export const Timeslots = () => {

    const dispatch = useAppDispatch();

    const getSlotsByDate = (date: Date) => {
        return dispatch(getTimeslots({
            date_slot: formatWithLocale(date, 'yyyy-MM-dd')
        }));
    }

    const {
        selectedDate,
        selectedDateByFormat,
        isOpenCalendar,
        openCalendar,
        selectDayAndCloseCalendar,
        selectDay,
        nextDay,
        prevDay
    } = useDatePicker({ select: getSlotsByDate });

    return (
        <Container>
            <SlotsContainer>
                <DatePickerInput
                    leftControlClick={prevDay}
                    rightControlClick={nextDay}
                    dateTextClick={openCalendar}
                    onSelect={selectDayAndCloseCalendar}
                    onMonthChange={selectDay}
                    isOpenCalendar={isOpenCalendar}
                    selected={selectedDate}
                    currentDate={selectedDateByFormat}
                />
                <TimeslotsTool changeDay={selectDay} />
            </SlotsContainer>

            <CurrentTimeSwitch switchTime={selectDay} />
        </Container>
    );
}