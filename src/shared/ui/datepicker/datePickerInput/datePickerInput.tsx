import { IconButton } from "shared/ui/buttons/iconButton";
import { DateInput, Container, CalendarWrapper } from "./styles";
import ContainerElementRight from "shared/assets/icons/arrow-right.svg";
import ContainerElementLeft from "shared/assets/icons/arrow-left.svg";
import { Flex } from "shared/ui/flex";
import { FC, useEffect, useState } from "react";
import { DayPicker } from 'react-day-picker';
import { ru } from "date-fns/locale";
import { format } from 'date-fns'

interface DatePickerInput {
    select: (date: Date) => void
    currentDate?: Date
}

type Day =  Date | undefined;

export const DatePickerInput: FC<DatePickerInput> = ({select, currentDate}) => {
    const [selectedDate, setSelectedDate] = useState<Day>(new Date());
    const [selectedDateByFormat, setSelectedDateByFormat] = useState<string>('');
    const [isOpenCalendar, setOpenCalendar] = useState<boolean>(false);

    const openCalendar = () => {
        if (isOpenCalendar) {
            setOpenCalendar(false);
        } else {
            setOpenCalendar(true);
        }
    }

    const selectDayAndCloseCalendar = (day: Day) => {
        setOpenCalendar(false);
        selectDay(day);
    }

    const selectDay = (day: Day) => {
        if (day) {
            setDayByFormat(day)
            setSelectedDate(day);
            select(day);
        }
    }

    const formatWithLocale = (day: Day, formatString: string) => {
        if (day) {
            return format(day, formatString, {locale: ru});
        }

        return false;
    }

    const setDayByFormat = (day: Day) => {
        const dayMonth = formatWithLocale(day, `dd MMMM`);
        const dayOfWeek = formatWithLocale(day, `eeeeee`);
        if (dayMonth && dayOfWeek) {
            const dayStr = dayMonth + ' ' + dayOfWeek.toUpperCase();
            setSelectedDateByFormat(dayStr);
        }
    }

    const increaseOrDecreaseDay = (day: Day, action: string = 'plus') => {
        if (day) {
            let newDate = 0;
            if (action === 'plus') {
                newDate = day.getDate() + 1;
            } else if (action === 'minus') {
                newDate = day.getDate() - 1;
            }

            day.setDate(newDate);
            return day;
        }
    }

    const setDay = (day: Day, action: string = 'plus') => {
        day = increaseOrDecreaseDay(day, action);
        setSelectedDate(day);
        setDayByFormat(day);
    }

    const nextDay = () => {
        setDay(selectedDate, 'plus');
    }

    const prevDay = () => {
        setDay(selectedDate, 'minus');
    }
    
    useEffect(() => {
        setDayByFormat(new Date());
    }, []);

    useEffect (() => {
        if (currentDate) {
            setDayByFormat(currentDate);
            setSelectedDate(currentDate);
        }
    }, [currentDate]);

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