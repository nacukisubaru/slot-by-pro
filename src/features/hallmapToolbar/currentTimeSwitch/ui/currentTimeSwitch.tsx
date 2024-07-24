import { FC } from "react";
import { TimeButton } from "shared/ui/buttons/iconButtons/timeButton/TimeButton";
import { useCurrentTime } from "../lib/useCurrentTime";
import { TSwitchTimeFunction } from "../lib/types";

interface CurrentTimeSwitchProps {
    switchTime: TSwitchTimeFunction
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({ switchTime }) => {

    const {setCurrentTime, currentTimeText} = useCurrentTime(switchTime);

    return (
        <div data-testid='current-time-switch'>
            <TimeButton text={currentTimeText} onClick={setCurrentTime} />
        </div>
    );
}