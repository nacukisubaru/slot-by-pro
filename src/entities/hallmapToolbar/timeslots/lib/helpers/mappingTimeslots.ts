import { getMinutes } from "date-fns";
import { BOOKED_SLOT, FREE_SLOT, FULL_SLOT } from "shared/consts/styleValues";

export const mappingTimeslots = (timeslots: Timeslot[]) => {
    const map = new Map();
    timeslots.map((slot) => {
        let slots: TimeslotMapItem[] = [];
        const date = new Date(slot.dt_start);
        let hour = date.getUTCHours();
   
        timeslots.map(slot => {
            if (slot.dt_start.indexOf(`T${hour}:`) != -1) {
                const date = new Date(slot.dt_start);
                let minute = getMinutes(date);
                 
                let color: TColorSlot = FREE_SLOT;

                if (slot.booked || slot.is_overbooked) {
                    color = BOOKED_SLOT;
                }

                if (!slot.vacancies) {
                    color = FULL_SLOT;
                }

                const cloneSlot: TimeslotMapItem = {
                    ...slot,
                    time: `${hour}:${minute}${!minute ? '0' : ''}`,
                    is_open: false,
                    selected: false,
                    color
                };

                slots.push(cloneSlot);
            }
        });

        map.set(hour, slots);
    });

    return [...map.entries()];
}