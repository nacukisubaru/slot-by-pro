import { getMinutes } from "date-fns";

export const mappingTimeslots = (timeslots: Timeslot[]) => {
    const map = new Map();
    timeslots.map((slot) => {
        let slots: TimeslotMapItem[] = [];
        const date = new Date(slot.dt_start);
        let hour = date.getUTCHours();
   
        timeslots.map(slot => {
            if (slot.dt_start.indexOf(`T${hour}:`) != -1) {
                console.log(slot.dt_start)
                const date = new Date(slot.dt_start);
                let minute =  getMinutes(date);
                const cloneSlot: TimeslotMapItem = {
                    ...slot,
                    time: `${hour}:${minute}`,
                    is_open: false
                };

                slots.push(cloneSlot);
            }
        });

        map.set(hour, slots);
    });

    return [...map.entries()];
}