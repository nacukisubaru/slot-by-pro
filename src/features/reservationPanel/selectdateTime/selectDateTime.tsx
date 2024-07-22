import { Flex } from "shared/ui/flex";
import { SelectValue } from "shared/ui/select/selectValue";
import { Container, Label } from "./styles";
import { Typography } from "shared/ui/typography";
import { SelectCalendarProvider, SelectControl, SelectDateValue, SelectMenu } from "shared/ui/select/selectCalendar";

export const SelectDateTime = () => {
    return (
        <>
            <Flex $gap="6px" $justify="space-between">
                <Container>
                    <Label htmlFor="date-select">
                        <Typography mode={"small"}>Дата</Typography>
                    </Label>
                    <SelectCalendarProvider>
                        <SelectValue
                            customMenu={SelectMenu}
                            customValue={SelectDateValue}
                            customControl={SelectControl}
                            changeValue={false}
                        />
                   </SelectCalendarProvider>
                </Container>

                <Container>
                    <Label htmlFor="time-select">
                        <Typography mode={"small"}>Время</Typography>
                    </Label>
                    <SelectValue
                        options={[
                            { value: '13:00', label: '13:00' },
                            { value: '13:15', label: '13:15' },
                            { value: '14:00', label: '14:00' },
                        ]}
                        defaultValue={{ value: '13:00', label: '13:00' }}
                    />
                </Container>
            </Flex>
        </>
    );
}