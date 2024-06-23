import { Container } from "./styles";
import { Flex } from "shared/ui/flex";
import { FC } from "react";
import { DatePickerInputProps  } from "shared/types";
import { Input } from 'shared/ui/Inputs/Input';
import { CalendarDatePicker } from "../calendarDatePicker";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { formatDateToDayMonthAndWeek } from "shared/lib/datepicker/dateHelper";
import "react-day-picker/dist/style.css";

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
                <Input width="190px" />
                <Flex 
                    $alignItems="center" 
                    $justify="space-between" 
                    $position="absolute" $top="1px" $width="191px" $height="29px">
                    <ArrowLeftIconButton onClick={leftControlClick}/>
                    <Flex role="date-text" $alignItems="center" $height="35px" $cursor="pointer" onClick={dateTextClick}>
                        {formatDateToDayMonthAndWeek(selected)}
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