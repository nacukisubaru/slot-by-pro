import { Flex } from "shared/ui/flex";
import { SelectValue } from "shared/ui/select/selectValue";
import { Container, DateContainer, InputDateContainer, InputTimeContainer, Wrapper } from "./styles";
import { SelectCalendarProvider, SelectControl, SelectDateValue, SelectMenu } from "shared/ui/select/selectCalendar";
import { LabelText } from "shared/ui/label";
import { SelectDate } from "shared/ui/select/selectCalendar/selectDate";
import { useSelectDateTime } from "../lib/useSelectDateTime";
import { durationObjects } from "shared/lib/time";
import { SelectTimeIncrement } from "shared/ui/select/selectTimeIncrement";
import { SelectIncrement } from "shared/ui/select/selectIncrement";
import { useOrderOptions } from "../lib/useOrderOptions";

export const SelectDateTime = () => {
    const { 
        setGuests, setTime, setDurationTime, 
        setSlotDate, timesOptions, timeslotDate
    } = useSelectDateTime();

    const {
        dateOption, durationOption, 
        timeOption, guestsOption
    } = useOrderOptions(timesOptions[0], timeslotDate);

    return (
        <Wrapper>
            <DateContainer>
                <Flex $gap="6px" $justify="space-between">
                    <InputDateContainer>
                        <LabelText htmlFor="date-select">Дата</LabelText>
                        <SelectCalendarProvider setDate={setSlotDate} date={dateOption}>
                            <SelectDate
                                customMenu={SelectMenu}
                                customValue={SelectDateValue}
                                customControl={SelectControl}
                            />
                        </SelectCalendarProvider>
                    </InputDateContainer>

                    <InputTimeContainer>
                        <LabelText htmlFor="time-select">Время</LabelText>
                        <SelectValue
                            options={timesOptions}
                            onChange={setTime}
                            defaultValue={timeOption}
                        />
                   </InputTimeContainer>
                </Flex>
            </DateContainer>

            <Flex $gap="6px" $justify="space-between">
                <Container>
                    <LabelText htmlFor="guest-select">Количество гостей</LabelText>
                    <SelectIncrement
                        options={[
                            { value: '1', label: '1' },
                            { value: '2', label: '2' },
                            { value: '3', label: '3' },
                            { value: '4', label: '4' },
                            { value: '5', label: '5' },
                            { value: '6', label: '6' },
                            { value: '7', label: '7' },
                            { value: '8', label: '8' },
                            { value: '9', label: '9' },
                            { value: '10', label: '10' },
                            { value: '11', label: '11' },
                            { value: '12', label: '12' },
                            { value: '13', label: '13' },
                            { value: '14', label: '14' },
                            { value: '15', label: '15' },
                        ]}
                        onChangeOption={setGuests}
                        defaultValue={guestsOption} />
                </Container>

                <Container>
                    <LabelText htmlFor="duration-select">Длительность</LabelText>
                    <SelectTimeIncrement
                          options={durationObjects}
                          onChangeOption={setDurationTime}
                          defaultValue={durationOption}
                          interval={15}
                    />                    
                </Container>
            </Flex>
        </Wrapper>
    );
}