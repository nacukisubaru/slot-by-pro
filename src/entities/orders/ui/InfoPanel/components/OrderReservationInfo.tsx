import { BasicCard } from "shared/ui/cards/basicCard";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { CardContent, Container, Content } from "../styles/content";
import { Flex } from "shared/ui/flex";
import { FC } from "react";

interface CardProps {
    children: React.ReactNode
    fitContent?: boolean
}

const Card: FC<CardProps> = ({ children, fitContent = true}) => {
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

export const OrderReservationInfo = () => {
    const EnhancedTypography = withTypographyContainer(Typography);
    
    return (
        <BasicCard>
            <Content>
                <Flex $justify="space-between" $width="90%">
                    <Container>
                        <EnhancedTypography mode="small">Время</EnhancedTypography >
                        <BasicCard variant="main">
                            <Card>18:00</Card>
                        </BasicCard>
                    </Container>
                    <Container>
                        <EnhancedTypography  mode="small">Количество гостей</EnhancedTypography >
                        <Card>4</Card>
                    </Container>
                </Flex>

                <Flex $justify="space-between" $width="90%">
                    <Container>
                        <EnhancedTypography  mode="small">Продолжительность</EnhancedTypography >
                        <Card>2 часа 30 минут</Card>
                    </Container>
                    <Container>
                        <EnhancedTypography  mode="small">Стол</EnhancedTypography >
                        <Card>123</Card>
                    </Container>
                </Flex>

                <EnhancedTypography  mode="small">Комментарий по бронированию</EnhancedTypography >
                <Card fitContent={false}>Попросил посадить на веранде</Card>
             
            </Content>
        </BasicCard>
    );
}