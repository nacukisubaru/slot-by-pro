import { FC } from "react";
import { Button } from "./styles";
import { Image } from "./styles";

export interface IconButtonProps {
    iconSrc: string
    isPrimary?: boolean
    styles?: IconButtonStyles
    role?: string
    onClick?: () => void
}

export interface IconButtonStyles {
    iconHeight?: string
    paddingButton?: string
    background?: string
}

export const IconButton: FC<IconButtonProps> = ({ iconSrc, isPrimary = false, styles, onClick, role="icon-button"}) => {
    return (
        <Button
            role={role}
            $primary={isPrimary}
            $padding={styles?.paddingButton}
            $background={styles?.background}
            onClick={onClick}
        >
            <Image role="image" src={iconSrc} height={styles?.iconHeight} />
        </Button>
    );
}