import { BasicCard } from "shared/ui/cards/basicCard";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { FC } from "react";
import { OrderPersonInfoProps } from "../../types/props";
import { AdditionalContent, Content, SubContent } from "./styles";

const EnhancedTypography = withTypographyContainer(Typography);

export const OrderPersonInfo: FC<OrderPersonInfoProps> = ({ person }) => {
    return (
        <BasicCard>
            <Content>
                <SubContent>
                    <EnhancedTypography mode="small">Имя</EnhancedTypography >
                    <EnhancedTypography isBold={true}>{person.name}</EnhancedTypography >
                </SubContent>

                <SubContent>
                    <EnhancedTypography mode="small">Номер телефона</EnhancedTypography >
                    <EnhancedTypography isBold={true}>{person.phone}</EnhancedTypography >
                </SubContent>

                {person.notes && (
                    <>
                        <EnhancedTypography mode="small">Комментарий из карточки гостя</EnhancedTypography >
                        <BasicCard variant="main">
                            <AdditionalContent>
                                <Typography>
                                    {person.notes}
                                </Typography>
                            </AdditionalContent>
                        </BasicCard>
                    </>
                )}
            </Content>
        </BasicCard>
    );
}