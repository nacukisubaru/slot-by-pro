import { openSlots } from "entities/hallmapToolbar/timeslots";
import { FC } from "react";
import { formatTime } from "shared/lib/helpers";
import { useAppDispatch } from "shared/lib/store";
import { TimeButton } from "shared/ui/buttons/iconButtons/timeButton/TimeButton";

interface CurrentTimeSwitchProps {
    switchTime: (currentTime: Date) => Promise<any> | void
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({switchTime}) => {
    const dispatch = useAppDispatch();

    const setCurrentTime = async () => {
        const date = new Date();
        const {hours} = formatTime({byUtc: false});
        
        await switchTime(date);
        dispatch(openSlots({hours}));     
    }

    return (
        <TimeButton onClick={setCurrentTime} />
    );
}