import { FC, ReactNode } from "react";
import { Button } from "./style";

interface SlotButtonProps {
    children: ReactNode
    isOpen?: boolean
}

export const SlotButton: FC<SlotButtonProps> = ({children, isOpen = false}) => {
    return (
        <>
            <Button $isOpen={isOpen}>{children}</Button>
        </>
    );
}