import { FC } from "react";
import time from 'assets/icons/time-icon.svg'
import { IconButton } from "../iconButton";

interface TimeButtonProps {
    onClick: () => void
}

export const TimeButton: FC<TimeButtonProps> = ({onClick}) => {
    return (
        <IconButton iconSrc={time} onClick={onClick} />
    );
}