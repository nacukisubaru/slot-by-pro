import { FC, ReactNode } from "react";
import { Button } from "./styles";

interface CircleButtonProps {
    onClick: () => void
    children: ReactNode
}

export const CircleButton: FC<CircleButtonProps> = ({onClick, children}) => {
    return <Button onClick={onClick}>{children}</Button>;
}