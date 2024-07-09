import { FC } from "react";
import time from 'assets/icons/time-icon.svg'
import { IconButton } from "../iconButton";
import { Flex } from "shared/ui/flex";

interface TimeButtonProps {
    onClick: () => void
    text: string
}

export const TimeButton: FC<TimeButtonProps> = ({onClick, text}) => {
    return (
        <Flex $direction="column" role="time-button" $alignItems="center" onClick={onClick}>
            <IconButton iconSrc={time} />
            {text}
        </Flex>
    );
}