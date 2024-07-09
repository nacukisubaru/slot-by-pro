import { FC, ReactNode } from "react";
import { Button } from "./styles";


interface BasicCircleButtonProps {
    onClick?: () => void
    children: ReactNode
    color?: string
}

export const BasicCircleButton: FC<BasicCircleButtonProps> = ({onClick, children}) => {
    return <Button onClick={onClick}>{children}</Button>;
}