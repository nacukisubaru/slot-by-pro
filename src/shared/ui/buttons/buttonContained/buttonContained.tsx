import { FC, ReactNode } from "react";
import { Button } from "./styles";

interface ButtonContained {
    children: ReactNode
    onClick?: () => void
    isFullWidth?: boolean
}

export const ButtonContained: FC<ButtonContained> = ({children, isFullWidth = false, onClick}) => {
    return (
        <Button role="button-contained" $isFullWidth={isFullWidth} onClick={onClick}>{children}</Button>
    );
}