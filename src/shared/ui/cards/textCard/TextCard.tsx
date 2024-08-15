import { Typography } from "shared/ui/typography";
import { BasicCard } from "../basicCard";
import { CardContent } from "./styles";
import { FC, ReactNode } from "react";
import { TVariant } from "../basicCard/types";

interface CardProps {
    children: ReactNode,
    variant?: TVariant,
    fitContent?: boolean
}

export const TextCard: FC<CardProps> = ({ variant = "main", fitContent = true, children }) => {
    return (
        <BasicCard variant={variant} fitContent={fitContent}>
            <CardContent>
                <Typography>
                    {children}
                </Typography>
            </CardContent>
        </BasicCard>
    );
};