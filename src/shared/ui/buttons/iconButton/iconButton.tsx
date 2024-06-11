import { FC } from "react";
import { Button } from "./styles";
import { Image } from "./styles";

interface IconButton {
    iconSrc: string
    isPrimary?: boolean
}

export const IconButton: FC<IconButton> = ({iconSrc, isPrimary = false}) => {
    return (
        <Button $primary={isPrimary}><Image src={iconSrc} /></Button>
    );
}