import { FC, ReactNode } from "react";
import { PanelStyles } from "./styles";

interface PanelProps {
    isOpen?: boolean
    children: ReactNode,
}

export const Panel: FC<PanelProps> = ({isOpen = true, children}) => {
    return (
        <PanelStyles $isOpen={isOpen}>
            {children}            
        </PanelStyles>
    );
}