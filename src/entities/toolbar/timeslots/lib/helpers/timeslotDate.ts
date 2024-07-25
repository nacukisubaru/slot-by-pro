import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { BookingTime, BookingSlot, Timeslot } from "../../model/types";
import { formatTime } from "shared/lib/time";

export const isCurrentDateSlotDate = (timeslot: Timeslot) => {
    const dateFromSlots = new Date(timeslot.dt_start);
    const date = new Date();
    const formatStr = 'yyyy-MM-dd';
    if (formatWithLocale(dateFromSlots, formatStr) !== formatWithLocale(date, formatStr)) {
        return false;
    }

    return true;
};

export const extractBookingTimes = (bookingSlots: BookingSlot[]): BookingTime[] => {
    const bookingTimes: BookingTime[] = [];
    bookingSlots.map(bookingSlot => {
        const hasSeats = bookingSlot.has_seats;
        const isExact = bookingSlot.is_exact;
        
        if (!bookingSlot.slot || !bookingSlot.slot.dt_start) {
            return false;
        }

        const formattedTime = formatTime({ time: bookingSlot.slot.dt_start });
        if (formattedTime) {
            bookingTimes.push({time: formattedTime.time, hasSeats, isExact}); 
        }
    });

    return bookingTimes;
}