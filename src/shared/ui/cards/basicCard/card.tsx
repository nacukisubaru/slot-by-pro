import { FC } from "react";
import { Card } from "./styles";
import { BasicCardProps } from "./types";

export const BasicCard: FC<BasicCardProps> = ({ children, variant, fitContent = false, isRoundedCorners = true, border = '' }) => {
    return (
        <Card 
            $variant={variant} 
            $fitContent={fitContent} 
            $isRoundedCorners={isRoundedCorners}
            $border={border}
        >
                {children}
        </Card>
    );
}