import { FC } from "react";
import { PreloaderContainer, TimeslotsScroll } from "./styles";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { withPreloader } from "shared/ui/spinner";
import { useTimeslots } from "../lib/timeslots/useTimeslots";
import TimeslotsListScroll from "./timeslotsListScroll";
import { TChangeDayFunc } from "../lib/timeslots/types";

interface TimeslotsToolProps {
    changeDay: TChangeDayFunc
}

const TimeslotsWithLoader = withPreloader(
    TimeslotsListScroll,
    PreloaderContainer
);

export const TimeslotsTool: FC<TimeslotsToolProps> = ({ changeDay }) => {
    const {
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
    } = useTimeslots(changeDay);

    return (
        <Flex $alignItems="center" data-testid="timeslots-list" $justify="space-between">
            <ArrowLeftIconButton onClick={scrollToLeft} />
             <TimeslotsScroll data-testid="timeslots-scroll" ref={ref}>
                <TimeslotsWithLoader
                    isLoading={isLoadingTimeslots}
                    error={error}
                    timeslots={timeslots}
                    ref={ref}
                    openSlotsList={openSlotsList}
                    closeSlotsList={closeSlotsList}
                    enableSlotUpdatesHandler={enableSlotUpdatesHandler}
                    selectSlot={selectSlot}
                /> 
            </TimeslotsScroll>
            <ArrowRightIconButton onClick={scrollToRight} />
        </Flex>
    );
}