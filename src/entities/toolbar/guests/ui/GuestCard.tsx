
import { BasicCard } from "shared/ui/cards/basicCard";
import { CardContent, CardInfo, Panel, TimeContent, Icon, TimeText, Title } from "./styles";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Flex } from "shared/ui/flex";
import { FC, ReactNode, useEffect, useState } from "react";
import { GuestsCardProps } from "../types/types";
import { BasicCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { formatTime } from "shared/lib/time";
import { toStartVisitForOrder } from "entities/orders";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectGuestsTab } from "../model/selectors";
import { Time } from "shared/ui/buttons/icons/time";
import { GuestsIcon } from "shared/ui/buttons/icons/guests";


export const GuestsCard: FC<GuestsCardProps> = ({
    id,
    guestName,
    guestVisit,
    guestQuantity,
    tables,
    showButton = true,
    buttonCallback
}) => {

    const [visitStart, setVisitStart] = useState('');
    const [visitEnd, setVisitEnd] = useState('');
    const currentTab = useAppSelector(selectGuestsTab);

    useEffect(() => {
        const start = formatTime({ time: guestVisit.visitStart });
        const end = formatTime({ time: guestVisit.visitEnd });
        if (start && end) {
            setVisitStart(start.time);
            setVisitEnd(end.time);
        }
    }, [guestVisit.visitStart, guestVisit.visitEnd]);

    const dispatch = useAppDispatch();
    const accomodateGuests = async () => {
        await dispatch(toStartVisitForOrder({ id }));
        buttonCallback && buttonCallback(currentTab);
    }

    return (
        <BasicCard>
            <CardContent $paddingBottom={!showButton}>
                <CardInfo>
                    <div>
                        <Title>{guestName}</Title>
                        <TimeContent>
                            <Icon><Time /></Icon>
                            <TimeText>{visitStart} - {visitEnd}</TimeText>
                            <div>
                                <GuestsIcon />
                            </div>
                            <TimeText>{guestQuantity}</TimeText>
                        </TimeContent>
                    </div>
                    <Flex $gap="5px">
                        {tables.map(table => {
                            return <BasicCircleButton>{table}</BasicCircleButton>;
                        })}
                    </Flex>
                </CardInfo>
                {showButton && (
                    <ButtonContained isFullWidth={true} onClick={accomodateGuests}>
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