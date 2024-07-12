import { FC } from "react";
import { TypographyProps } from "./types";
import { TypographyText } from "./styles";

export const Typography: FC<TypographyProps> = ({children, mode, isBold = false, isMainColor}) => {
    return (
        <TypographyText $mode={mode} $isBold={isBold} $isMainColor={isMainColor}>
            {children}
        </TypographyText>
    );
}