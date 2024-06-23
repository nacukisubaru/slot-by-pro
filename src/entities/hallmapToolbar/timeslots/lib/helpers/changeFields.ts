import { formatTime } from "shared/lib/helpers";

interface ByFieldParams {
    field: string
    value: any
}

export const getTimeslotByHours = (
    timeslotsMap: TimeslotsMap[], 
    hours: string
): TimeslotMapItem[] | false => {
    const slot = timeslotsMap.find(item => item[0] === hours);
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

export const changeField = (timeslotsMap: TimeslotsMap[], field: string, fieldValue: any, hours: string, byField?: ByFieldParams) => {
    const slot = timeslotsMap.find((item: TimeslotsMap) => item[0] === hours);
    if (slot?.length) {
        const slots = slot[1];
        slots.map((slot: any) => {
            if (byField) {
                if (slot[byField['field']] === byField['value']) {
                    slot[field] = fieldValue;
                }
            } else {
                slot[field] = fieldValue;
            }
        });
    }

    return timeslotsMap;
}

export const changeOpenFieldByHour = (timeslotsMap: TimeslotsMap[], hours: string, isOpen: boolean) => {
    const newTimeslots = [...timeslotsMap];

    if (isOpen) {
        newTimeslots.map((slot) => {
            slot[1].map((itemSlot) => {
                itemSlot.is_open = false;
            })
        })
    }

    return changeField(
        newTimeslots,
        'is_open',
        isOpen,
        hours
    )
}

export const changeSelectedFieldBySlotTime = (timeslotsMap: TimeslotsMap[], slotDate: string, selected: boolean) => {
    const { time, hours } = formatTime({ time: slotDate });
    return changeField(
        timeslotsMap,
        'selected',
        selected,
        hours,
        { field: 'time', value: time }
    );
}