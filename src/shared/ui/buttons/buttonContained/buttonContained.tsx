import { FC, ReactNode } from "react";
import { Button } from "./styles";

interface ButtonContained {
    children: ReactNode
    onClick?: () => void
}

export const ButtonContained: FC<ButtonContained> = ({children, onClick}) => {
    return (
        <Button role="button-contained" onClick={onClick}>{children}</Button>
    );
}