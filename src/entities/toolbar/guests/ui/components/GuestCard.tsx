
import { BasicCard } from "shared/ui/cards/basicCard";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { FC, useEffect, useState } from "react";
import { BasicCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { formatTime } from "shared/lib/time";
import { toStartVisitForOrder } from "entities/orders";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectGuestsTab } from "../../model/selectors";
import { Time } from "shared/ui/buttons/icons/time";
import { GuestsIcon } from "shared/ui/buttons/icons/guests";
import { CardContent, CardInfo, Icon, TablesList, TimeContent, TimeText, Title } from "../styles/card";
import { GuestsCardProps } from "../types/components";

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
                    <TablesList>
                        {tables.map(table => {
                            return <BasicCircleButton>{table}</BasicCircleButton>;
                        })}
                    </TablesList>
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