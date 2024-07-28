import { FC, ReactNode } from "react";
import { Button } from "./styles";

interface ButtonContained {
    children: ReactNode
    onClick?: () => void
    isFullWidth?: boolean
    padding?: string
    background?: string | false
    color?: string | false,
    hover?: boolean,
    disabled?: boolean
}

export const ButtonContained: FC<ButtonContained> = ({
    children, padding, onClick, 
    isFullWidth = false, 
    background = '',
    color,
    hover = true,
    disabled = false
}) => {
    return (
        <Button 
            role="button-contained" 
            $isFullWidth={isFullWidth} 
            $padding={padding}
            $background={background}
            $color={color}
            $hover={hover}
            $disabled={disabled}
            onClick={onClick}
        >
                {children}
        </Button>
    );
}