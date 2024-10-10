import { TimeslotMapItem, TimeslotsMap } from 'entities/toolbar/timeslots';
import { WithPreloaderHOC } from 'shared/ui/spinner';

export type TChangeDayFunc = (day: Date) => void;

export interface TimeslotsListScrollProps extends WithPreloaderHOC {
	timeslots: TimeslotsMap[];
	openSlotsList: (timeslot: TimeslotsMap) => void;
	closeSlotsList: (hours: string) => void;
	enableSlotUpdatesHandler: (view: {
		first?: boolean;
		last?: boolean;
	}) => void;
	selectSlot: (slot: TimeslotMapItem, hours: string) => void;
}
