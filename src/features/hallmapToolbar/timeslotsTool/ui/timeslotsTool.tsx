import { closeSlots, getTimeslots, openSlots, } from "entities/hallmapToolbar/timeslots";
import { TimeslotsList } from "entities/hallmapToolbar/timeslots";
import { useEffect, useState } from "react";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { TimeslotsScroll } from "./styles";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { addDays, subDays } from "date-fns";

export const TimeslotsTool = () => {
    const dispatch = useAppDispatch();
    const timeslots = useAppSelector(state => state.timeslotsReducer.timeslotsMap);
    const timeslotsList = useAppSelector(state => state.timeslotsReducer.timeslots);
    const [scrollCoord, setScrollCoord] = useState(0);
    const [isBlockLeftButton, setBlockLeftButton] = useState(false);
    const [isBlockRightButton, setBlockRightButton] = useState(false);

    useEffect(() => {
        dispatch(getTimeslots({
            date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd')
        }));
    }, []);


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
        if (!isBlockRightButton) {
            const coord = scrollCoord + 200;
            setScrollCoord(coord);
            console.log(coord);
            scroll({ left: coord });
        }
    }

    const scrollToLeft = () => {
        if (!isBlockLeftButton) {
            const coord = scrollCoord - 200;
            setScrollCoord(coord);
            console.log(coord);
            scroll({ left: coord });
        }
    }

    const updateTimeslots = (options: UpdateTimeslotParams) => {
        let currentDay = new Date(timeslotsList[0].dt_start);
        if (options.first) {
            currentDay = subDays(currentDay, 1);
            setBlockLeftButton(true);
        } else if (options.last) {
            currentDay = addDays(currentDay, 1);
            setBlockRightButton(true);
        }

        if (options.last === false) {
            setBlockRightButton(false);
        } else if (options.first === false) {
            setBlockLeftButton(false);
        }

        if (options.first || options.last) {
            dispatch(getTimeslots({
                date_slot: formatWithLocale(currentDay, 'yyyy-MM-dd')
            }));
        }
    }

    return (
        <Flex alignItems="center">
            <ArrowLeftIconButton onClick={scrollToLeft} />
            <TimeslotsScroll id="slots-scroll">
                {timeslots.map((item: TimeslotsMap, index: number) => {          
                    return <TimeslotsList
                        timeslot={item}
                        openSlotsList={openSlotsList}
                        closeSlotsList={closeSlotsList}
                        view={timeslots.length - 1 === index}
                        viewFirst={index === 0}
                        updateSlots={updateTimeslots}
                    />
                })}

            </ TimeslotsScroll>
            <ArrowRightIconButton onClick={scrollToRight} />
        </Flex>
    );
}