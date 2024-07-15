import { FC } from "react";
import { IconButton } from "../iconButton";
import closeIcon from 'assets/icons/small-close-icon.svg';

interface SmallCloseIconButtonProps {
    onClick?: () => void
}

export const SmallCloseIconButton: FC<SmallCloseIconButtonProps> = ({ onClick }) => {
    return <IconButton
        role="close-button"
        iconSrc={closeIcon}
        styles={{ iconHeight: '12px', width: '16px', height: '16px' }}
        onClick={onClick}
    />;
}