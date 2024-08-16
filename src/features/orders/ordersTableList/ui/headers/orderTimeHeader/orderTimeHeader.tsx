import { FC } from "react";
import { Typography } from "shared/ui/typography";
import { CardContent, MarginBottom } from "./styles";
import { BasicCard } from "shared/ui/cards/basicCard";


export const OrderTimeHeader: FC<{ time: string }> = ({ time }) => {
    return (
        <MarginBottom>
            <BasicCard variant="info">
                <CardContent>
                    <Typography>
                        {time}
                    </Typography>
                </CardContent>
            </BasicCard>
        </MarginBottom>
    )
}