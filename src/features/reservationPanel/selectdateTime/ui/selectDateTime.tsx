import { Flex } from "shared/ui/flex";
import { SelectValue } from "shared/ui/select/selectValue";
import { Container, Wrapper } from "../ui/styles";
import { Typography } from "shared/ui/typography";
import { SelectCalendarProvider, SelectControl, SelectDateValue, SelectMenu } from "shared/ui/select/selectCalendar";
import { LabelText } from "shared/ui/label";

export const SelectDateTime = () => {
    return (
        <Wrapper>
            <Flex $gap="6px" $justify="space-between">
                <Container>
                    <LabelText htmlFor="date-select">
                        <Typography mode={"small"}>Дата</Typography>
                    </LabelText>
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
                    <LabelText htmlFor="time-select">
                        <Typography mode={"small"}>Время</Typography>
                    </LabelText>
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
        </Wrapper>
    );
}