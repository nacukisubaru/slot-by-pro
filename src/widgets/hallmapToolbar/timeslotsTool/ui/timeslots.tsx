import { DatePickerTool, TimeslotsTool } from "features/hallmapToolbar";
import { Flex } from "shared/ui/flex";

export const Timeslots = () => {
    return (
        <>
            <Flex alignItems="end" gap="40px">
                <DatePickerTool></DatePickerTool>
                <TimeslotsTool></TimeslotsTool>
            </Flex>
       </>
    );
}