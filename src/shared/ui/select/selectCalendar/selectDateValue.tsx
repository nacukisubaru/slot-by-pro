import { useCalendarDatepicker } from "shared/lib/selectCalendar";
import { DateValueContainer } from "./styles";
import { Typography } from "shared/ui/typography";

export const SelectDateValue = () => {
    const { dateString, toggleCalendarMenu } = useCalendarDatepicker();
    return (
        <DateValueContainer onClick={toggleCalendarMenu}>
            <Typography>{dateString}</Typography>
        </DateValueContainer>
    );
}