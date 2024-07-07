import { formatTime } from "shared/lib/time";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { getTimeslotByField, getTimeslotByHours } from "./findTimeslots";

interface ByFieldParams {
    field: string
    value: any
}

export const changeField = (timeslotsMap: TimeslotsMap[], field: string, fieldValue: any, hours: string, byField?: ByFieldParams) => {
    const slots = getTimeslotByHours(timeslotsMap, hours);
    const changedSlots: TimeslotMapItem[] = [];
    if (slots) {
        slots.map((slot: any) => {

            if (!(field in slot)) {
                throw new Error(`Field ${field} does not exist in the slot object.`);
            }

            if (byField) {
                if (slot[byField['field']] === byField['value']) {
                    slot[field] = fieldValue;
                }
            } else {
                slot[field] = fieldValue;
            }

            changedSlots.push(slot);
        });
    }
    
    return changedSlots;
}

export const changeOpenFieldByHour = (timeslotsMap: TimeslotsMap[], hours: string, isOpen: boolean) => {
    
    if (isOpen) {
        timeslotsMap.map((slot) => {
            slot[1].map((itemSlot) => {
                if (itemSlot.is_open) {
                    itemSlot.is_open = false;
                }
            })
        })
    }

    return changeField(
        timeslotsMap,
        'is_open',
        isOpen,
        hours
    )
}

export const changeSelectedFieldBySlotTime = (timeslotsMap: TimeslotsMap[], slot: TimeslotMapItem, prevSlot: TimeslotMapItem, selected: boolean) => {
    const formatedTime = formatTime({ time: slot.dt_start });
    if (!formatedTime) {
        return false;
    }

    const { time, hours } = formatedTime;

    const prevSlotFormatedTime = formatTime({ time: prevSlot.dt_start });
    if (!prevSlotFormatedTime) {
        return false;
    }

    const prevSlotHours = prevSlotFormatedTime.hours;

    const slotsByHours = getTimeslotByHours(timeslotsMap, prevSlotHours);
    if (slotsByHours) {
        const slotByTime = getTimeslotByField(slotsByHours, 'time', prevSlot.time);
        if (slotByTime) {
            slotByTime.selected = false;
        }
    }

    return changeField(
        timeslotsMap,
        'selected',
        selected,
        hours,
        { field: 'time', value: time }
    );
}