import { FC, ReactNode } from "react";
import { Button } from "./style";

interface SlotButtonProps {
    children: ReactNode
    isOpen?: boolean
    color?: TColorSlot
}

export const SlotButton: FC<SlotButtonProps> = ({children, isOpen = false, color}) => {
    return (
        <>
            <Button $isOpen={isOpen} color={color}>{children}</Button>
        </>
    );
}