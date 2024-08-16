import { FC, ReactNode } from "react";
import { PanelStyles } from "./styles";

interface PanelProps {
    isOpen?: boolean
    children: ReactNode,
    height?: string
}

export const Panel: FC<PanelProps> = ({isOpen = true, children, height}) => {
    return (
        <PanelStyles $isOpen={isOpen} $height={height}>
            {children}
        </PanelStyles>
    );
}