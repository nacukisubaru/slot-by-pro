import { DatePickerTool, TimeslotsTool } from "features/hallmapToolbar";
import { Flex } from "shared/ui/flex";

export const Timeslots = () => {
    return (
        <>
            <Flex alignItems="center" gap="40px">
                <DatePickerTool></DatePickerTool>
                <TimeslotsTool></TimeslotsTool>
            </Flex>
       </>
    );
}