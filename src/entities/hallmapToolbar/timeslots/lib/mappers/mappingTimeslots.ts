export const mappingTimeslots = (timeslots: Timeslot[]) => {
    const map = new Map();
    timeslots.map((slot) => {
        let slots: Timeslot[] = [];
        const date = new Date(slot.dt_start);
        let hour  = date.getUTCHours();
   
        timeslots.map(slot => {
            if (slot.dt_start.indexOf(`T${hour}:`) != -1) {
                console.log(slot.dt_start)
                slots.push(slot);
            }
        });

        map.set(hour, slots);
    });

    return map;
}