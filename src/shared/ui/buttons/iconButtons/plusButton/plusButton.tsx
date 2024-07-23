import { FC } from "react";
import { IconButton } from "../iconButton";
import plusIcon from 'assets/icons/plus.svg';

interface PlusIconButtonProps {
    onClick: () => void
}

export const PlusButton: FC<PlusIconButtonProps> = ({ onClick }) => {
    return <IconButton
        role="plus-button"
        iconSrc={plusIcon}
        onClick={onClick}
    />;
}