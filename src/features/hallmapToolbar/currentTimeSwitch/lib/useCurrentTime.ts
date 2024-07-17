import { getOrdersByDateTime } from "entities/orders";
import { getTimeslotByHours, getTimeslotByMinutesRange, openSlots, scrollToSlot, selectLastTimeUse, selectTimeslots, selectTimeslotsMap } from "entities/toolbar/timeslots";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { formatTime, FormatTimeObject, getDiffBetweenDates, useTime } from "shared/lib/time";
import { TSwitchTimeFunction } from "./types";

export const useCurrentTime = (switchTime: TSwitchTimeFunction) => {
    const dispatch = useAppDispatch();
    const timeslotsMap = useAppSelector(selectTimeslotsMap);
    const timeslots = useAppSelector(selectTimeslots);
    const lastTimeUsed = useAppSelector(selectLastTimeUse);
    const [currentTimeText, setCurrentTimeText] = useState<string>('');
    const prevTimeText = useRef<string>(currentTimeText);
    const { formattedTime, time } = useTime();

    const memoizedSwitchTime = useCallback((currentTime: Date) => {
        switchTime(currentTime);
    }, [switchTime]);

    const setCurrentTime = async () => {
        if (timeslots.length) {
            const dateFromSlots = new Date(timeslots[0].dt_start);
            const date = new Date();

            if (formattedTime) {
                const hours = formattedTime.hours;
                const formatStr = 'yyyy-MM-dd';
                
                if (formatWithLocale(dateFromSlots, formatStr) !== formatWithLocale(date, formatStr)) {
                    await switchTime(date);
                } else {
                    await dispatch(openSlots({ hours }));
                    scrollByHours(hours);
                }
                
                getWaitingGuests(hours);
            }
        }
    }

    const scrollByHours = (hours: string) => {
        scrollToSlot(hours);
    }

    const autoScrollByTime = useCallback(async (formattedTime: FormatTimeObject, time: Date) => {
        if (formattedTime) {
            const { hours } = formattedTime;
            const notEqualsHours = currentTimeText !== `${hours}:00`;
            const slotsByHours = getTimeslotByHours(timeslotsMap, hours);
            if (slotsByHours) {
                const slotByTime = getTimeslotByMinutesRange(slotsByHours, time);
                if (slotByTime) {
                    const formatedTime = formatTime({time: slotByTime.dt_start});
                    if (formatedTime) {
                        const timeText = formatedTime.time;
                        const notEqualsTime = currentTimeText !== timeText;
                        if (notEqualsTime) {
                            setCurrentTimeText(timeText);
                        }
                    }
                } else {
                    if (notEqualsHours) {
                        setCurrentTimeText(`${hours}:00`);
                    }
                }
            } else {
                if (notEqualsHours) {
                    setCurrentTimeText(`${hours}:00`);
                }
            }
        }
    }, [setCurrentTimeText, currentTimeText, timeslotsMap]);

    //TO DO разобраться с memo & dependency
    useEffect(() => {
        if (formattedTime) {
            if (formattedTime.timeWithSec === '00:00:00') {
                memoizedSwitchTime(time);
            } else {
                autoScrollByTime(formattedTime, time);
            }
        }
    }, [formattedTime, time, memoizedSwitchTime, autoScrollByTime]);

   
    const getWaitingGuests = useCallback(async (hours: string) => {
        const openedTimeslots = getTimeslotByHours(timeslotsMap, hours);
        if (openedTimeslots) {
            const dt_start = openedTimeslots[0].dt_start;
            if (dt_start) {
                dispatch(getOrdersByDateTime({ dt_start }));
            }
        }
    }, [dispatch, timeslotsMap]);

    const openSlotsAndScrollTimeline = useCallback(async (hours: string) => {
        await dispatch(openSlots({ hours, isAuto: true }));
        await getWaitingGuests(hours);
        scrollByHours(hours);
    }, [dispatch, getWaitingGuests]);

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
    }, [currentTimeText, time, formattedTime, lastTimeUsed, openSlotsAndScrollTimeline]); 

    return {
        setCurrentTime,
        formattedTime,
        currentTimeText
    }
}