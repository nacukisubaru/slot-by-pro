import { FC, ReactNode } from "react";
import { Button } from "./styles";

interface ButtonContained {
    children: ReactNode
}

export const ButtonContained: FC<ButtonContained> = ({children}) => {
    return (
        <Button role="button-contained">{children}</Button>
    );
}