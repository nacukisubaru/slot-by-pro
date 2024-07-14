import { closeSlots, openSlots, selectErrorTimeslots, selectTimeslot, selectTimeslots, selectTimeslotsLoader, selectTimeslotsMap, TimeslotMapItem, TimeslotsMap, UpdateTimeslotParams } from "entities/toolbar/timeslots";
import { LegacyRef, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { addDays, subDays } from "date-fns";

import { getResourcesState } from "entities/hallmap/model/hallmapThunk";
import { getOrdersByDateTime } from "entities/orders/model/ordersThunk";
import { selectGuestsTab } from "entities/toolbar/guests";
import { TChangeDayFunc } from "./types";


export const useTimeslots = (changeDay: TChangeDayFunc) => {
    const ref: LegacyRef<HTMLDivElement> | undefined = useRef(null);
    const dispatch = useAppDispatch();
    const timeslots = useAppSelector(selectTimeslotsMap);
    const timeslotsList = useAppSelector(selectTimeslots);
    const error = useAppSelector(selectErrorTimeslots);
    const isLoadingTimeslots = useAppSelector(selectTimeslotsLoader);
    const guestsTab = useAppSelector(selectGuestsTab);
    const [scrollCoord, setScrollCoord] = useState(0);
    const [isComponentInit, setComponentInit] = useState(false);
    const [enableSlotUpdatesBy, setEnableSlotUpdatesByOptions] = useState<UpdateTimeslotParams>({
        first: true,
        last: false
    });

    useEffect(() => {
        if (isComponentInit) {
            changeDay(new Date());
        }
        setComponentInit(true);
    }, [isComponentInit]);

    const openSlotsList = (timeslot: TimeslotsMap) => {
        const hours = timeslot[0];
        const timeslotItem: TimeslotMapItem[] = timeslot[1];
        if (!timeslotItem[0].is_open) {
            dispatch(openSlots({ hours }));
            if (guestsTab === 'Ожидание') {
                dispatch(getOrdersByDateTime({dt_start: timeslotItem[0].dt_start}));
            }
        }
    }

    const closeSlotsList = (hours: string) => {
        dispatch(closeSlots({ hours }));
    }

    const scroll = (scrollOptions: ScrollToOptions) => {
        ref.current && ref.current.scroll(scrollOptions)
    }

    const scrollToRight = () => {
        if (!enableSlotUpdatesBy.last) {
            const coord = scrollCoord + 135;
            setScrollCoord(coord);
            scroll({ left: coord });
        }

        updateTimeslots('last');
    }

    const scrollToLeft = () => {
        if (!enableSlotUpdatesBy.first) {
            const coord = scrollCoord - 135;
            setScrollCoord(coord);
            scroll({ left: coord });
        }

        updateTimeslots('first');
    }

    const updateTimeslots = (checkBy: string = '') => {
        let currentDay = new Date(timeslotsList[0].dt_start);
        if (checkBy === 'last' && enableSlotUpdatesBy.last) {
            currentDay = addDays(currentDay, 1);
            changeDay(currentDay);
            scroll({ left: 0 });
            setScrollCoord(0);
        } else if (checkBy === 'first' && enableSlotUpdatesBy.first) {
            currentDay = subDays(currentDay, 1);
            changeDay(currentDay);
        }
    }

    const enableSlotUpdatesHandler = (options: UpdateTimeslotParams) => {
        // console.log({opt: options})
        // setEnableSlotUpdatesByOptions(prev => {
        //     return { ...prev, ...options };
        // })
    }

    const selectSlot = (slot: TimeslotMapItem) => {
        dispatch(selectTimeslot({ slot }));
        dispatch(getResourcesState({dt_requested: slot.dt_start}));
        if (guestsTab === 'Ожидание') {
            dispatch(getOrdersByDateTime({dt_start: slot.dt_start}));
        }
    }

    useEffect(() => {
        if (!isLoadingTimeslots && ref.current) {
            const scrollContainer = ref.current;

            const handleScroll = () => {
                const scrollLeft = scrollContainer.scrollLeft;
                setScrollCoord(scrollLeft);
            };

            scrollContainer.addEventListener('scroll', handleScroll);
            return () => scrollContainer.removeEventListener('scroll', handleScroll);
        }

    }, [isLoadingTimeslots]);

    return {
        timeslots,
        ref,
        isLoadingTimeslots,
        error,
        openSlotsList,
        closeSlotsList,
        scrollToRight,
        scrollToLeft,
        enableSlotUpdatesHandler,
        selectSlot
    }
}