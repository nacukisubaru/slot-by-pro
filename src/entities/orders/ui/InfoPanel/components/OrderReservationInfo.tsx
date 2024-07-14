import { BasicCard } from "shared/ui/cards/basicCard";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { CardContent, Container, Content, TablesList } from "../styles/content";
import { Flex } from "shared/ui/flex";
import { FC, useEffect, useState } from "react";
import { OrderReservationInfoProps } from "../types/props";
import { formatDuration, formatTime } from "shared/lib/time";
import { Appointment } from "entities/orders/model/types";

interface CardProps {
    children: React.ReactNode
    fitContent?: boolean
}

const Card: FC<CardProps> = ({ children, fitContent = true }) => {
    return (
        <BasicCard variant="main" fitContent={fitContent}>
            <CardContent>
                <Typography>
                    {children}
                </Typography>
            </CardContent>
        </BasicCard>
    );
};

export const OrderReservationInfo: FC<OrderReservationInfoProps> = ({ appointment, notes }) => {
    const EnhancedTypography = withTypographyContainer(Typography);
    const [visitStart, setVisitStart] = useState('');

    useEffect(() => {
        if (appointment) {
            if (appointment.dt_visit_start) {
                const start = formatTime({ time: appointment.dt_visit_start });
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
                    <Flex $justify="space-between" $width="90%">
                        <Container>
                            <EnhancedTypography mode="small">Время</EnhancedTypography >
                            <BasicCard variant="main">
                                <Card>{visitStart}</Card>
                            </BasicCard>
                        </Container>
                        <Container>
                            {appointment.participants_count && (
                                <>
                                    <EnhancedTypography mode="small">Количество гостей</EnhancedTypography >
                                    <Card>{appointment.participants_count}</Card>
                                </>
                            )}
                        </Container>
                    </Flex>

                    <Flex $justify="space-between" $width="90%" $gap="33px">
                        {visitStart && appointment.duration && (
                            <Container>
                                <EnhancedTypography mode="small">Продолжительность</EnhancedTypography >
                                <Card>{formatDuration(appointment.dt_visit_start, appointment.duration)}</Card>
                            </Container>
                        )}

                        {appointment.resources && (
                            <Container>
                                <EnhancedTypography mode="small">Стол</EnhancedTypography>
                                <TablesList>
                                    {appointment.resources.map((resource) => {
                                        return <Card>{resource.name}</Card>;
                                    })}
                                </TablesList>
                            </Container>
                        )}

                    </Flex>

                    {notes && (
                        <>
                            <EnhancedTypography mode="small">Комментарий по бронированию</EnhancedTypography >
                            <Card fitContent={false}>{notes}</Card>
                        </>
                    )}

                </Content>
            )}
        </BasicCard>
    );
}