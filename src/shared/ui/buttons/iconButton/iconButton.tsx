import { FC } from "react";
import { Button } from "./styles";
import { Image } from "./styles";

interface IconButton {
    iconSrc: string
    isPrimary?: boolean
}

export const IconButton: FC<IconButton> = ({iconSrc, isPrimary = false}) => {
    return (
        <Button role="menu-icon-button" $primary={isPrimary}><Image role="image" src={iconSrc} /></Button>
    );
}