import { FC, ReactNode } from "react";
import { Button } from "./style";

interface SlotButtonProps {
    children: ReactNode
    isOpen?: boolean
    isSelected?: boolean
    color?: TColorSlot
    onClick?: () => void
}

export const SlotButton: FC<SlotButtonProps> = ({
    children,
    isOpen = false,
    isSelected = false,
    color,
    onClick
}) => {
    return (
        <>
            <Button
                role={`slot-button-${children}`}
                $isOpen={isOpen}
                $isSelected={isSelected}
                color={color}
                onClick={onClick}>
                {isOpen && children}
            </Button>
        </>
    );
}