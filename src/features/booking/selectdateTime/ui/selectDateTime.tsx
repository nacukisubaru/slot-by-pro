import { Flex } from "shared/ui/flex";
import { SelectValue } from "shared/ui/select/selectValue";
import { Container, DateContainer, InputDateContainer, InputTimeContainer, Wrapper } from "./styles";
import { Typography } from "shared/ui/typography";
import { SelectCalendarProvider, SelectControl, SelectDateValue, SelectMenu } from "shared/ui/select/selectCalendar";
import { LabelText } from "shared/ui/label";
import { SelectIncrement } from "shared/ui/select/selectIncrement";
import { SelectDate } from "shared/ui/select/selectCalendar/selectDate";
import { useSelectDateTime } from "../lib/useSelectDateTime";


export const SelectDateTime = () => {
    const { setGuests, setTime, setDurationTime } = useSelectDateTime();

    return (
        <Wrapper>
            <DateContainer>
                <Flex $gap="6px" $justify="space-between">
                    <InputDateContainer>
                        <LabelText htmlFor="date-select">
                            <Typography mode={"small"}>Дата</Typography>
                        </LabelText>
                        <SelectCalendarProvider>
                            <SelectDate
                                customMenu={SelectMenu}
                                customValue={SelectDateValue}
                                customControl={SelectControl}
                            />
                        </SelectCalendarProvider>
                    </InputDateContainer>

                    <InputTimeContainer>
                        <LabelText htmlFor="time-select">
                            <Typography mode={"small"}>Время</Typography>
                        </LabelText>
                        <SelectValue
                            options={[
                                { value: '13:00', label: '13:00' },
                                { value: '13:15', label: '13:15' },
                                { value: '14:00', label: '14:00' },
                            ]}
                            onChange={setTime}
                            defaultValue={{ value: '13:00', label: '13:00' }}
                        />
                   </InputTimeContainer>
                </Flex>
            </DateContainer>

            <Flex $gap="6px" $justify="space-between">
                <Container>
                    <LabelText htmlFor="guest-select">
                        <Typography mode={"small"}>Количество гостей</Typography>
                    </LabelText>
                    <SelectIncrement
                         options={[
                            { value: '1', label: '1' },
                            { value: '2', label: '2' },
                            { value: '3', label: '3' },
                        ]}
                        onChangeOption={setGuests}
                        defaultValue={{ value: '2', label: '2' }} 
                    />
                </Container>

                <Container>
                    <LabelText htmlFor="duration-select">
                        <Typography mode={"small"}>Длительность</Typography>
                    </LabelText>
                    
                    <SelectIncrement
                        options={[
                            { value: '02:00', label: '02:00' },
                            { value: '03:00', label: '03:00' },
                            { value: '04:00', label: '04:00' },
                        ]}
                        onChangeOption={setDurationTime}
                        defaultValue={{ value: '02:00', label: '02:00' }}
                    />
                    
                </Container>
            </Flex>
        </Wrapper>
    );
}