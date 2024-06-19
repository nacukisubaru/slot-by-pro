import { closeSlots, openSlots } from "entities/hallmapToolbar/timeslots";
import { TimeslotsList } from "entities/hallmapToolbar/timeslots";
import { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { TimeslotsScroll } from "./styles";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { addDays, subDays } from "date-fns";
import { InView } from "react-intersection-observer";

interface TimeslotsToolProps {
    changeDay: (day: Date) => void
}

export const TimeslotsTool:FC<TimeslotsToolProps> = ({changeDay}) => {
    const dispatch = useAppDispatch();
    const timeslots = useAppSelector(state => state.timeslotsReducer.timeslotsMap);
    const timeslotsList = useAppSelector(state => state.timeslotsReducer.timeslots);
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
        const hour = timeslot[0];
        const timeslotItem: TimeslotMapItem[] = timeslot[1];
        if (!timeslotItem[0].is_open) {
            dispatch(openSlots({ hour }));
        }
    }

    const closeSlotsList = (hour: number) => {
        dispatch(closeSlots({ hour }));
    }

    const scroll = (scrollOptions: ScrollToOptions) => {
        document.getElementById("slots-scroll")?.scroll(scrollOptions)
    }

    const scrollToRight = () => {
        if (!enableSlotUpdatesBy.last) {
            const coord = scrollCoord + 120;
            setScrollCoord(coord);
            scroll({ left: coord });
        }
        
        updateTimeslots('last');
    }

    const scrollToLeft = () => {
        if (!enableSlotUpdatesBy.first) {
            const coord = scrollCoord - 120;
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
        } else if ( checkBy === 'first' && enableSlotUpdatesBy.first) {
            currentDay = subDays(currentDay, 1);
            changeDay(currentDay);
        }
    }

    const enableSlotUpdatesHandler = (options: UpdateTimeslotParams) => {
        setEnableSlotUpdatesByOptions(prev => {
             return {...prev, ...options};
        })
    }

    return (
        <Flex alignItems="center">
            <ArrowLeftIconButton onClick={scrollToLeft} />
            <TimeslotsScroll id="slots-scroll">
                <InView as="span" onChange={(inView, _) => enableSlotUpdatesHandler({first: inView})} />
                    {timeslots.map((item: TimeslotsMap, index: number) => {          
                        return <TimeslotsList
                            timeslot={item}
                            openSlotsList={openSlotsList}
                            closeSlotsList={closeSlotsList}
                            view={timeslots.length - 1 === index}
                            viewFirst={index === 0}
                            enableSlotUpdates={enableSlotUpdatesHandler}
                        />
                    })}
                <InView as="span" onChange={(inView, _) => enableSlotUpdatesHandler({last: inView})}/>
            </ TimeslotsScroll>
            <ArrowRightIconButton onClick={scrollToRight} />
        </Flex>
    );
}