import { BasicCard } from "shared/ui/cards/basicCard";
import { AdditionalContent, Content, SubContent } from "../styles/content";
import { Typography, withTypographyContainer } from "shared/ui/typography";

const EnhancedTypography = withTypographyContainer(Typography);

export const OrderPersonInfo = () => {
    return (
        <BasicCard>
            <Content>
                <SubContent>
                    <EnhancedTypography mode="small">Имя</EnhancedTypography >
                    <EnhancedTypography isBold={true}>Анатолий</EnhancedTypography >
                </SubContent>

                <SubContent>
                    <EnhancedTypography mode="small">Номер телефона</EnhancedTypography >
                    <EnhancedTypography isBold={true}>+7 999 999 99 99</EnhancedTypography >
                </SubContent>

                <EnhancedTypography mode="small">Комментарий из карточки гостя</EnhancedTypography >
                <BasicCard variant="main">
                    <AdditionalContent>
                        <Typography>
                            Аллергия на мёд, любит сидеть у окна. Очень вредный и конфликтный
                        </Typography>
                    </AdditionalContent>
                </BasicCard>
            </Content>
        </BasicCard>
    );
}