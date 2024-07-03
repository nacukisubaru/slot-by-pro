import { TimeslotsMap } from "entities/toolbar/timeslots";
import { TimeslotsList } from "entities/toolbar/timeslots";
import { FC } from "react";
import { TimeslotsScroll } from "./styles";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { InView } from "react-intersection-observer";
import { Preloader, PreloaderContainer } from "shared/ui/spinner";
import { useTimeslots } from "../lib/timeslots/useTimeslots";

interface TimeslotsToolProps {
    changeDay: TChangeDayFunc
}

export const TimeslotsTool: FC<TimeslotsToolProps> = ({ changeDay }) => {
   
    const {
        timeslots,
        ref,
        isLoadingTimeslots,
        openSlotsList,
        closeSlotsList,
        scrollToRight,
        scrollToLeft,
        enableSlotUpdatesHandler,
        selectSlot
    } = useTimeslots(changeDay);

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
                            time={item[0]}
                            slots={item[1]}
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