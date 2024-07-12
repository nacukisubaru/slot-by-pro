import { FC } from "react";
import { TypographyProps } from "./types";
import { TypographyContainer, TypographyText } from "./styles";

export const Typography: FC<TypographyProps> = ({children, mode, isBold = false, isMainColor}) => {
    return (
        <TypographyText $mode={mode} $isBold={isBold} $isMainColor={isMainColor}>
            {children}
        </TypographyText>
    );
}

export const withTypographyContainer = (Component: React.ComponentType<TypographyProps>, bottom?: string) => {
    return (props: TypographyProps) => (
        <TypographyContainer $marginBottom={bottom}>
            <Component {...props} />
        </TypographyContainer>
    );
};