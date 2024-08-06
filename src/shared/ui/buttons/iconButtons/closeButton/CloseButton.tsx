import { FC } from "react";
import { IconButton } from "../iconButton";
import closeIcon from 'assets/icons/close-icon.svg';

interface CloseIconButtonProps {
    onClick: () => void,
    styles?: {
        iconHeight: string,
        width?: string,
        height?: string
    }
}

export const CloseIconButton: FC<CloseIconButtonProps> = ({
    onClick, 
    styles = {iconHeight: '16px'}
}) => {
    return <IconButton 
            role="close-button" 
            iconSrc={closeIcon} 
            styles={styles}
            onClick={onClick} 
        />;
}