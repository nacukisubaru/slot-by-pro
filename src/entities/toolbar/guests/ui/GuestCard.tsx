
import { BasicCard } from "shared/ui/cards/basicCard";
import { CardContent, Panel, TimeContent, Title } from "./styles";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Flex } from "shared/ui/flex";
import { FC, ReactNode, useEffect, useState } from "react";
import { GuestsCardProps } from "../types/types";
import { BasicCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { formatTime } from "shared/lib/time";


export const GuestsCard: FC<GuestsCardProps> = ({
    guestName,
    guestVisit,
    guestQuantity,
    tableName,
    showButton = true
}) => {

    const [visitStart, setVisitStart] = useState('');
    const [visitEnd, setVisitEnd] = useState('');

    useEffect(() => {
        const start = formatTime({ time: guestVisit.visitStart });
        const end = formatTime({ time: guestVisit.visitEnd });
        if (start && end) {
            setVisitStart(start.time);
            setVisitEnd(end.time);
        }
    }, [guestVisit.visitStart, guestVisit.visitEnd]);

    return (
        <BasicCard>
            <CardContent $paddingBottom={!showButton}>
                <Flex $justify="space-between">
                    <div>
                        <Title>{guestName}</Title>
                        <TimeContent>
                            {visitStart} - {visitEnd} {guestQuantity}
                        </TimeContent>
                    </div>
                    <div>
                        <BasicCircleButton>{tableName}</BasicCircleButton>
                    </div>
                </Flex>
                {showButton && (
                    <ButtonContained>
                        Разместить
                    </ButtonContained>
                )}
            </CardContent>
        </BasicCard>
    );
}

interface GuestsPanelProps {
    children: ReactNode
}

export const GuestsPanel: FC<GuestsPanelProps> = ({ children }) => {
    return (
        <Panel id="guests-panel">
            {children}
        </Panel>
    );
}