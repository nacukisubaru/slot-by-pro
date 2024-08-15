import { BasicCard } from "shared/ui/cards/basicCard";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { Flex } from "shared/ui/flex";
import { FC, useEffect, useState } from "react";
import { OrderReservationInfoProps } from "../../types/props";
import { formatDuration, formatTime } from "shared/lib/time";
import { Container, Content, TablesList } from "./styles";
import { TextCard } from "shared/ui/cards/textCard";

export const OrderReservationInfo: FC<OrderReservationInfoProps> = ({ appointment, notes }) => {
    const EnhancedTypography = withTypographyContainer(Typography);
    const [visitStart, setVisitStart] = useState('');

    useEffect(() => {
        if (appointment) {
            if (appointment.dt_start) {
                const start = formatTime({ time: appointment.dt_start });
                if (start) {
                    setVisitStart(start.time);
                }
            }
        }
    }, [appointment]);

    return (
        <BasicCard>
            {appointment && (
                <Content>
                    <Flex $justify="space-between" $wrap="wrap">
                        <Flex $direction="column">
                            <Container>
                                <EnhancedTypography mode="small">Время</EnhancedTypography >
                                <TextCard>{visitStart}</TextCard>
                            </Container>

                            {visitStart && appointment.duration && (
                                <Container>
                                    <EnhancedTypography mode="small">Продолжительность</EnhancedTypography >
                                    <TextCard>{formatDuration(appointment.dt_visit_start, appointment.duration)}</TextCard>
                                </Container>
                            )}
                        </Flex>

                        <Flex $direction="column" $width="185px">
                            <Container>
                                {appointment.participants_count && (
                                    <>
                                        <EnhancedTypography mode="small">Количество гостей</EnhancedTypography >
                                        <TextCard>{appointment.participants_count}</TextCard>
                                    </>
                                )}
                            </Container>

                            {appointment.resources && (
                                <Container>
                                    <EnhancedTypography mode="small">Стол</EnhancedTypography>
                                    <TablesList>
                                        {appointment.resources.map((resource) => {
                                            return <TextCard key={resource.id}>{resource.name}</TextCard>;
                                        })}
                                    </TablesList>
                                </Container>
                            )}

                        </Flex>
                    </Flex>

                    {notes && (
                        <>
                            <EnhancedTypography mode="small">Комментарий по бронированию</EnhancedTypography >
                            <TextCard fitContent={false}>{notes}</TextCard>
                        </>
                    )}

                </Content>
            )}
        </BasicCard>
    );
}