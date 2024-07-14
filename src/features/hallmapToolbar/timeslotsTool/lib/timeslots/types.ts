import { TimeslotsMap } from "entities/toolbar/timeslots";

export type TChangeDayFunc = (day: Date) => void

export interface TimeslotsListScrollProps {
    timeslots: TimeslotsMap[];
    openSlotsList: (timeslot: TimeslotsMap) => void;
    closeSlotsList: (hours: string) => void;
    enableSlotUpdatesHandler: (view: { first?: boolean; last?: boolean }) => void;
    selectSlot: (slot: any) => void;
}