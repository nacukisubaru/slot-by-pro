import { Container, DateText } from "./styles";
import { Flex } from "shared/ui/flex";
import { FC } from "react";
import { DatePickerInputProps  } from "shared/types";
import { Input } from 'shared/ui/Inputs/Input';
import { CalendarDatePicker } from "../calendarDatePicker";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { formatDateToDayMonthAndWeek, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import "react-day-picker/dist/style.css";
import { capitalizeFirstLetter } from "shared/lib/string";

export const DatePickerInput: FC<DatePickerInputProps> = ({
    selected,
    isOpenCalendar,
    onSelect,
    onMonthChange,
    leftControlClick,
    rightControlClick,
    dateTextClick,
}) => {

    return (
        <Container>
            <Container>
                <Input width="165px" height="50px" borderRadius="50px" />
                <Flex 
                    $alignItems="center" 
                    $justify="space-between" 
                    $position="absolute" $top="1px" $width="165px" $height="50px">
                    <ArrowLeftIconButton onClick={leftControlClick}/>
                    <Flex 
                        $direction="column" 
                        role="date-text" 
                        $alignItems="center" 
                        $height="35px"
                        $margin="0 0 13px 0"
                        $cursor="pointer" onClick={dateTextClick}>
                            <DateText>
                                {capitalizeFirstLetter(formatWithLocale(selected, `eeeeee`))}
                            </DateText>
                            <DateText>
                                {formatWithLocale(selected, `dd MMMM`)}
                            </DateText>
                    </Flex>
                    <ArrowRightIconButton onClick={rightControlClick} />
                </Flex>
            </Container>
            <Container $left="-16px">
                <CalendarDatePicker
                    mode="single"
                    selected={selected}
                    onSelect={onSelect}
                    onMonthChange={onMonthChange}
                    isOpenCalendar={isOpenCalendar}
                />
            </Container>
        </Container >
    );
}