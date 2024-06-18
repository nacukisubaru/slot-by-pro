export const changeField = (timeslotsMap: TimeslotsMap[], field: string, fieldValue: any, findedChangable: TimeslotsMap[] | undefined) => {
    const slot = findedChangable;
    if (slot?.length) {
        const slots = slot[1];
        slots.map((slot) => {
            slot[field] = fieldValue;
        });
    }

    return timeslotsMap;
}

export const changeOpenFieldByHour = (timeslotsMap: TimeslotsMap[], hour: number) => {
    const newTimeslots = [...timeslotsMap];
    const findedChangeble = newTimeslots.find((item: TimeslotsMap) => item[0] === hour);

    newTimeslots.map((slot) => {
        slot[1].map((itemSlot) => {
            itemSlot.is_open = false;
        })
    })

    return changeField(
        newTimeslots, 
        'is_open', 
        true, 
        findedChangeble 
    )
}

export const changeCloseFieldByHour = (timeslotsMap: TimeslotsMap[], hour: number) => {
    const findedChangeble = timeslotsMap.find((item: TimeslotsMap) => item[0] === hour);
    
    return changeField(
        timeslotsMap, 
        'is_open', 
        false, 
        findedChangeble 
    )
}