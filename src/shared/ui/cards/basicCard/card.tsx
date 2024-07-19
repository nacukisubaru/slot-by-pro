import { FC } from "react";
import { Card } from "./styles";
import { BasicCardProps } from "./types";

export const BasicCard: FC<BasicCardProps> = ({ children, variant, fitContent = false, isRoundedCorners = true }) => {
    return (
        <Card 
            $variant={variant} 
            $fitContent={fitContent} 
            $isRoundedCorners={isRoundedCorners}
        >
                {children}
        </Card>
    );
}