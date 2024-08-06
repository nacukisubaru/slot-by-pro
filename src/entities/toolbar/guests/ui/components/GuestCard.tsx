
import { BasicCard } from "shared/ui/cards/basicCard";
import { FC, useEffect, useState } from "react";
import { BasicCircleButton } from "shared/ui/buttons/iconButtons/circleButtons";
import { formatTime } from "shared/lib/time";
import { CardContent, CardInfo, Icon, TablesList, TimeContent, TimeText, Title } from "../styles/card";
import { GuestsCardProps } from "../types/components";
import { TimeIcon } from "shared/ui/icons/time";
import { GuestsIcon } from "shared/ui/icons/guests";
import { Truncate } from "shared/ui/truncate";

export const GuestsCard: FC<GuestsCardProps> = ({
    id,
    guestName,
    guestVisit,
    guestQuantity,
    tables,
    select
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

    const selectCardId = () => {
        select && select(id)
    }

    return (
        <BasicCard>
            <CardContent>
                <CardInfo>
                    <div>
                        <Title onClick={selectCardId}><Truncate>{guestName}</Truncate></Title>
                        <TimeContent>
                            <Icon><TimeIcon /></Icon>
                            <TimeText>{visitStart} - {visitEnd}</TimeText>
                            <div>
                                <GuestsIcon />
                            </div>
                            <TimeText>{guestQuantity}</TimeText>
                        </TimeContent>
                    </div>
                    <TablesList>
                        {tables.map(table => {
                            return <BasicCircleButton key={table}>{table}</BasicCircleButton>;
                        })}
                    </TablesList>
                </CardInfo>
            </CardContent>
        </BasicCard>
    );
}