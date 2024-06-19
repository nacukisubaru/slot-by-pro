import { openSlots } from "entities/hallmapToolbar/timeslots";
import { FC } from "react";
import { useAppDispatch } from "shared/lib/store";
import { TimeButton } from "shared/ui/buttons/iconButtons/timeButton/TimeButton";

interface CurrentTimeSwitchProps {
    switchTime: (currentTime: Date) => Promise<any> | void
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({switchTime}) => {
    const dispatch = useAppDispatch();

    const setCurrentTime = async () => {
        const date = new Date();
        const hour = date.getHours();

        await switchTime(date);
        dispatch(openSlots({hour}));       
    }

    return (
        <TimeButton onClick={setCurrentTime} />
    );
}