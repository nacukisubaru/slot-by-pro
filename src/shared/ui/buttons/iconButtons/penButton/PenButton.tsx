import { FC } from "react";
import { IconButton } from "../iconButton";
import penIcon from 'assets/icons/pen-icon.svg';

interface PenIconButtonProps {
    onClick: () => void
}

export const PenIconButton: FC<PenIconButtonProps> = ({onClick}) => {
    return <IconButton 
            role="pen-button" 
            iconSrc={penIcon} 
            onClick={onClick} 
        />;
}