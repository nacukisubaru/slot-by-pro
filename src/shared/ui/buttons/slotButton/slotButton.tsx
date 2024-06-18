import { FC, ReactNode } from "react";
import { Button } from "./style";

interface SlotButtonProps {
    children?: ReactNode
}

export const SlotButton: FC<SlotButtonProps> = ({children}) => {
    return (
        <>
            <Button $isOpen={children ? true : false}>{children}</Button>
        </>
    );
}