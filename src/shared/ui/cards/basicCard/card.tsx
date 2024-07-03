import { FC, ReactNode } from "react";
import { Card } from "./styles";

interface BasicCardProps {
    children: ReactNode
}

export const BasicCard: FC<BasicCardProps> = ({children}) => {
    return (
        <Card>{children}</Card>
    );
}