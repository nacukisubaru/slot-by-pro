import { getTimeslotByField, getTimeslotByHours, openSlots, selectTimeslotsMap } from "entities/hallmapToolbar/timeslots";
import { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { formatTime, useTime } from "shared/lib/time";
import { TimeButton } from "shared/ui/buttons/iconButtons/timeButton/TimeButton";

interface CurrentTimeSwitchProps {
    switchTime: (currentTime: Date) => Promise<any> | void
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({ switchTime }) => {
    const dispatch = useAppDispatch();
    const timeslotsMap = useAppSelector(selectTimeslotsMap);
    const [currentTimeText, setCurrentTimeText] = useState<string>('');
    const { formattedTime } = useTime();

    const setCurrentTime = async () => {
        const date = new Date();
        const { hours } = formatTime({ byUtc: false });

        await switchTime(date);
        await dispatch(openSlots({ hours }));
        scrollByHours(hours);
    }

    const scrollByHours = (hours: string) => {
        document.getElementById(`hour-${hours}`)?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    const autoScrollByTime = async () => {
        if (formattedTime) {
            const { hours, time } = formattedTime;
            const slotsByHours = getTimeslotByHours(timeslotsMap, hours);
            if (slotsByHours) {
                const slotByTime = getTimeslotByField(slotsByHours, 'time', time);
                const notEqualsTime = currentTimeText !== formattedTime.time;
                const notEqualsHours = currentTimeText !== `${hours}:00`;

                if (slotByTime) {
                    if (notEqualsTime) {
                        setCurrentTimeText(formattedTime.time);
                    }
                } else {
                    if (notEqualsHours) {
                        setCurrentTimeText(`${hours}:00`);
                    }
                }

                if (notEqualsTime && notEqualsHours) {
                    await dispatch(openSlots({ hours }));
                    scrollByHours(hours);
                }
            }
        }
    }

    useEffect(() => {
        autoScrollByTime();  
    }, [formattedTime]);

return (
    <>
        {currentTimeText && (<TimeButton text={currentTimeText} onClick={setCurrentTime} />)}
    </>
);
}