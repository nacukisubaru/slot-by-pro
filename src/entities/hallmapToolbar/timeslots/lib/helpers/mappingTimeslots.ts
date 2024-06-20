import { BOOKED_SLOT, FREE_SLOT, FULL_SLOT } from "shared/consts/styleValues";
import { formatTime } from "shared/lib/helpers";


export const mappingTimeslots = (timeslots: Timeslot[]) => {
    const map = new Map();
    timeslots.map((slot) => {
        let slots: TimeslotMapItem[] = [];
        const {hours} = formatTime({time: slot.dt_start});
        timeslots.map(slot => {
            if (slot.dt_start.indexOf(`T${hours}:`) != -1) {
                const {time} = formatTime({time: slot.dt_start});
          
                let color: TColorSlot = FREE_SLOT;

                if (slot.booked || slot.is_overbooked) {
                    color = BOOKED_SLOT;
                }

                if (!slot.vacancies) {
                    color = FULL_SLOT;
                }

                const cloneSlot: TimeslotMapItem = {
                    ...slot,
                    time,
                    is_open: false,
                    selected: false,
                    color
                };

                slots.push(cloneSlot);
            }
        });

        map.set(hours, slots);
    });

    return [...map.entries()];
}