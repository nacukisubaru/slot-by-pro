import { getTimeslotByHours, getTimeslotByMinutesRange, openSlots, selectLastTimeUse, selectTimeslots, selectTimeslotsMap } from "entities/toolbar/timeslots";
import { useEffect, useRef, useState } from "react";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { formatTime, FormatTimeObject, getDiffBetweenDates, useTime } from "shared/lib/time";

export const useCurrentTime = (switchTime: TSwitchTimeFunction) => {
    const dispatch = useAppDispatch();
    const timeslotsMap = useAppSelector(selectTimeslotsMap);
    const timeslots = useAppSelector(selectTimeslots);
    const lastTimeUsed = useAppSelector(selectLastTimeUse);
    const [currentTimeText, setCurrentTimeText] = useState<string>('');
    const prevTimeText = useRef<string>(currentTimeText);

    const { formattedTime, time } = useTime();

    const setCurrentTime = async () => {
        //console.log({timeslots22: timeslots})
        if (timeslots.length) {
            console.log({timeslots})
            const dateFromSlots = new Date(timeslots[0].dt_start);
            console.log({dateFromSlots})
            const date = new Date();

            const { hours } = formatTime({ byUtc: false });
            
            const formatStr = 'yyyy-MM-dd';
            console.log({dat1: formatWithLocale(dateFromSlots, formatStr), dat2: formatWithLocale(date, formatStr)})
            if (formatWithLocale(dateFromSlots, formatStr) !== formatWithLocale(date, formatStr)) {
                await switchTime(date);
            }
            
            await dispatch(openSlots({ hours }));
            scrollByHours(hours);
        }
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
                const slotByTime = getTimeslotByMinutesRange(slotsByHours, time);
                console.log({slotByTime})
                if (slotByTime) {
                    const timeText = formatTime({time: slotByTime.dt_start}).time;
                    const notEqualsTime = currentTimeText !== timeText;
                    if (notEqualsTime) {
                        setCurrentTimeText(timeText);
                    }
                } else {
                    if (notEqualsHours) {
                        setCurrentTimeText(`${hours}:00`);
                    }
                }
            } 
            else {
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

    const openSlotsAndScrollTimeline = async (hours: string) => {
        await dispatch(openSlots({ hours, isAuto: true }));
        scrollByHours(hours);
    } 

    useEffect(() => {
        if (formattedTime) {
            const hours = formattedTime.hours;
            const diffTimes = getDiffBetweenDates(time, lastTimeUsed);
            const diffMinutes = diffTimes && (diffTimes.minutes >= 10 || prevTimeText.current === '');
            if (prevTimeText.current !== currentTimeText && diffMinutes) {
                openSlotsAndScrollTimeline(hours);
            }
        }

        prevTimeText.current = currentTimeText;
    }, [currentTimeText, time, formattedTime]);

    return {
        setCurrentTime,
        currentTimeText
    }
}