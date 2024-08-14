import { FC } from "react";
import { Typography } from "shared/ui/typography";
import { MarginBottom, CardContent } from "./styles";

export const OrderDateHeader: FC<{date: string}> = ({date}) => {
    return (
        <MarginBottom>
            <CardContent>
                <Typography isBold={true}>{date}</Typography>
            </CardContent>
        </MarginBottom>
    )
}