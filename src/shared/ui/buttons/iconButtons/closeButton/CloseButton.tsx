import { FC } from "react";
import { IconButton } from "../iconButton";
import closeIcon from 'assets/icons/close-icon.svg';

interface CloseIconButtonProps {
    onClick: () => void
}

export const CloseIconButton: FC<CloseIconButtonProps> = ({onClick}) => {
    return <IconButton 
            role="close-button" 
            iconSrc={closeIcon} 
            styles={{iconHeight: '16px'}} 
            onClick={onClick} 
        />;
}