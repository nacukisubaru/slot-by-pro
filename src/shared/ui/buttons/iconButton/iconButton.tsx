import { FC } from "react";
import { Button } from "./styles";
import { Image } from "./styles";

export interface IconButtonProps {
    iconSrc: string
    isPrimary?: boolean
    styles?: IconButtonStyles
    onClick?: () => void
}

export interface IconButtonStyles {
    iconHeight?: string
    paddingButton?: string
}

export const IconButton: FC<IconButtonProps> = ({ iconSrc, isPrimary = false, styles, onClick }) => {
    return (
        <Button
            role="menu-icon-button"
            $primary={isPrimary}
            padding={styles?.paddingButton}
            onClick={onClick}
        >
            <Image role="image" src={iconSrc} height={styles?.iconHeight} />
        </Button>
    );
}