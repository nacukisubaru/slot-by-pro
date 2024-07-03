
import { BasicCard } from "shared/ui/cards/basicCard";
import { CardContent, TimeContent, Title } from "./styles";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Flex } from "shared/ui/flex";
import { CircleButton } from "shared/ui/buttons/iconButtons/circleButton";
import { FC } from "react";
import { GuestsCardProps } from "../types/types";

export const GuestsCard: FC<GuestsCardProps> = ({
    guestName,
    guestVisit,
    guestQuantity,
    tableName
}) => {
    return (
        <BasicCard>
            <CardContent>
                <Flex $justify="space-between">
                    <div>
                        <Title>{guestName}</Title>
                        <TimeContent>
                            {guestVisit.visitStart} - {guestVisit.visitEnd} {guestQuantity}
                        </TimeContent>
                    </div>
                    <div>
                        <CircleButton onClick={() => {}}>{tableName}</CircleButton>
                    </div>
                </Flex>
                <ButtonContained>
                    Гости пришли
                </ButtonContained>
            </CardContent>
        </BasicCard>
    );
}