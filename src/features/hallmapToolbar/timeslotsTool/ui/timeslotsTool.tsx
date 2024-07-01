import { closeSlots, openSlots, selectTimeslot, selectTimeslots, selectTimeslotsLoader, selectTimeslotsMap, TimeslotMapItem, TimeslotsMap, UpdateTimeslotParams } from "entities/toolbar/timeslots";
import { TimeslotsList } from "entities/toolbar/timeslots";
import { FC, LegacyRef, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { TimeslotsScroll } from "./styles";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { addDays, subDays } from "date-fns";
import { InView } from "react-intersection-observer";
import { Preloader, PreloaderContainer } from "shared/ui/spinner";
import { getResourcesState } from "entities/hallmap/model/hallmapThunk";

interface TimeslotsToolProps {
    changeDay: (day: Date) => void
}

export const TimeslotsTool: FC<TimeslotsToolProps> = ({ changeDay }) => {
    const ref: LegacyRef<HTMLDivElement> | undefined = useRef(null);
    const dispatch = useAppDispatch();
    const timeslots = useAppSelector(selectTimeslotsMap);
    const timeslotsList = useAppSelector(selectTimeslots);
    const isLoadingTimeslots = useAppSelector(selectTimeslotsLoader);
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
        setEnableSlotUpdatesByOptions(prev => {
            return { ...prev, ...options };
        })
    }

    const selectSlot = (slot: TimeslotMapItem) => {
        dispatch(selectTimeslot({ slot }));
        dispatch(getResourcesState({dt_requested: slot.dt_start}));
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

    return (
        <Flex $alignItems="center" data-testid="timeslots-list" $justify="space-between">
            <ArrowLeftIconButton onClick={scrollToLeft} />
            {isLoadingTimeslots ? (
                <PreloaderContainer>
                    <Preloader />
                </PreloaderContainer>
            ) : (
                <TimeslotsScroll data-testid="timeslots-scroll" ref={ref}>
                    {/* <InView as="div" style={{ padding: '2px' }} onChange={(inView, _) => enableSlotUpdatesHandler({ first: inView })} /> */}
                    {timeslots.map((item: TimeslotsMap) => {
                        return <TimeslotsList
                            timeslot={item}
                            openSlotsList={openSlotsList}
                            closeSlotsList={closeSlotsList}
                            selectSlot={selectSlot}
                            key={item[0]}
                        />
                    })}
                    {/* <InView as="div" style={{ padding: '2px' }} onChange={(inView, _) => enableSlotUpdatesHandler({ last: inView })} /> */}
                </ TimeslotsScroll>
            )}


            <ArrowRightIconButton onClick={scrollToRight} />
        </Flex>
    );
}