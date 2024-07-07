import { TimeslotMapItem, TimeslotsMap } from "../..";

export const getTimeslotByHours = (
    timeslotsMap: TimeslotsMap[], 
    hours: string
): TimeslotMapItem[] | false => {
    const slot = timeslotsMap.find(item => item[0] == hours);
    if (slot) {
        return slot[1];
    }

    return false;
}

export const getTimeslotByField = (
    timeslotsMap: TimeslotMapItem[], 
    field: string,
    value: any
): TimeslotMapItem | false => {
    const slot = timeslotsMap.find((item: any) => item[field] === value);
    if (slot) {
        return slot;
    }

    return false;
}

export const getTimeslotByMinutesRange = (timeslotsMap: TimeslotMapItem[], time: Date) => {
    let minute = time.getUTCMinutes();
    if (minute === 59) {
        minute = minute -1;
    }
    
    const slot = timeslotsMap.find((item: TimeslotMapItem) => minute >= item.minuteBeginSlot && minute < item.minuteEndSlot);
    if (slot) {
        return slot;
    }

    return false;
}