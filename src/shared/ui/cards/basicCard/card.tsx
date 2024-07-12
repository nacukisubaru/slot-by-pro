import { FC } from "react";
import { Card } from "./styles";
import { BasicCardProps } from "./types";

export const BasicCard: FC<BasicCardProps> = ({children, variant, fitContent = false}) => {
    return (
        <Card $variant={variant} $fitContent={fitContent}>{children}</Card>
    );
}