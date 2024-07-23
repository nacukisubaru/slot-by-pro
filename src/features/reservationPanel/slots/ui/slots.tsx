import { Timeslot } from "entities/toolbar/timeslots";
import { FC, useState } from "react";
import { TEXT_COLOR } from "shared/consts";
import { formatTime } from "shared/lib/time";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Flex } from "shared/ui/flex";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";

interface SlotsProps {
    slots: Timeslot[]
}

export const Slots: FC<SlotsProps> = ({ slots }) => {
    const [currentActive, setCurrentActive] = useState<string>('');
    const activeSlot = (time: string) => {
        setCurrentActive(time);
    }

    return (
        <Container>
            <LabelText>Доступные слоты</LabelText>
            <Flex $gap="5px" $wrap="wrap">
                {slots.map(slot => {
                    const formattedTime = formatTime({ time: slot.dt_start, byUtc: false });
                    if (formattedTime) {
                        return (
                            <ButtonContained
                                    padding="8px 12px"
                                    background={currentActive !== formattedTime.time && "white"}
                                    color={currentActive !== formattedTime.time && TEXT_COLOR}
                                    onClick={() => { activeSlot(formattedTime.time) }}
                                    hover={false}
                                >
                                {formattedTime.time}
                            </ButtonContained>
                        );
                    }
                })}
            </Flex>
        </Container>
    );
}