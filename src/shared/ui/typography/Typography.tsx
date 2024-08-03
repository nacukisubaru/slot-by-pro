import { FC } from "react";
import { TypographyProps } from "./types";
import { TypographyText } from "./styles";

export const Typography: FC<TypographyProps> = ({
    children, 
    mode, 
    isBold = false,
    truncate = false,
    colorVariant = 'default'    
}) => {
    return (
        <TypographyText 
            $mode={mode} 
            $isBold={isBold} 
            $colorVariant={colorVariant}
            $truncate={truncate}
        >
            {children}
        </TypographyText>
    );
}