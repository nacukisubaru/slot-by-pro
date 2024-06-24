import { getTimeslotByField, getTimeslotByHours, openSlots, selectLastTimeUse, selectTimeslotsMap } from "entities/hallmapToolbar/timeslots";
import { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { formatTime, FormatTimeObject, getDiffBetweenDates, useTime } from "shared/lib/time";
import { TimeButton } from "shared/ui/buttons/iconButtons/timeButton/TimeButton";

interface CurrentTimeSwitchProps {
    switchTime: (currentTime: Date) => Promise<any> | void
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({ switchTime }) => {
    const dispatch = useAppDispatch();
    const timeslotsMap = useAppSelector(selectTimeslotsMap);
    const lastTimeUsed = useAppSelector(selectLastTimeUse);
    const [currentTimeText, setCurrentTimeText] = useState<string>('');
    const { formattedTime, time } = useTime();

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

    const autoScrollByTime = async (formattedTime: FormatTimeObject, time: Date) => {
        if (formattedTime) {
            const { hours } = formattedTime;
            const notEqualsHours = currentTimeText !== `${hours}:00`;
            const slotsByHours = getTimeslotByHours(timeslotsMap, hours);
            if (slotsByHours) {
                const slotByTime = getTimeslotByField(slotsByHours, 'time', formattedTime.time);
                const notEqualsTime = currentTimeText !== formattedTime.time;
                
                const diffTimes = getDiffBetweenDates(time, lastTimeUsed);
                const diffMinutes = diffTimes && diffTimes.minutes <= -5;

                if (slotByTime) {
                    if (notEqualsTime) {
                        setCurrentTimeText(formattedTime.time);
                    }
                } else {
                    if (notEqualsHours) {
                        setCurrentTimeText(`${hours}:00`);
                    }
                }
                
                if (notEqualsTime && notEqualsHours && (diffMinutes || !currentTimeText)) {
                    await dispatch(openSlots({ hours, isAuto: true }));
                    scrollByHours(hours);
                }
            } else {
                if (notEqualsHours) {
                    setCurrentTimeText(`${hours}:00`);
                }
            }
        }
    }

    useEffect(() => {
        if (formattedTime) {
            if (formattedTime.timeWithSec === '00:00:00') {
                switchTime(time);
            } else {
                autoScrollByTime(formattedTime, time);
            }
        }
    }, [formattedTime, time]);

return (
    <>
        {currentTimeText && (<TimeButton text={currentTimeText} onClick={setCurrentTime} />)}
    </>
);
}