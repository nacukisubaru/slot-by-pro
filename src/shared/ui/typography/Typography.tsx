import { FC } from "react";
import { TypographyProps } from "./types";
import { TypographyText } from "./styles";

export const Typography: FC<TypographyProps> = ({
    children, 
    mode, 
    isBold = false,
    truncate = false,
    isMainColor
}) => {
    return (
        <TypographyText 
            $mode={mode} 
            $isBold={isBold} 
            $isMainColor={isMainColor}
            $truncate={truncate}
        >
            {children}
        </TypographyText>
    );
}