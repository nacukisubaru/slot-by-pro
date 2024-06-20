interface ByFieldParams {
    field: string
    value: any
}

export const changeField = (timeslotsMap: TimeslotsMap[], field: string, fieldValue: any, hour: number, byField?: ByFieldParams) => {
    const slot = timeslotsMap.find((item: TimeslotsMap) => item[0] === hour);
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

export const changeOpenFieldByHour = (timeslotsMap: TimeslotsMap[], hour: number, isOpen: boolean) => {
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
        hour
    )
}

export const changeSelectedFieldBySlotTime = (timeslotsMap: TimeslotsMap[], slotDate: Date, selected: boolean) => {
    const date = new Date(slotDate);
    const hour = date.getUTCHours();
    const minute = date.getMinutes();
    const time = `${hour}:${minute}${!minute ? '0' : ''}`;

    return changeField(
        timeslotsMap,
        'selected', 
        selected,
        hour,
        {field: 'time', value: time}
    );
}