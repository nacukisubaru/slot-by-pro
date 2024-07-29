import { Option } from "shared/types";
import { TColorSlot } from "shared/types/stylesTypes"


export interface TimeslotsParams {
    date_slot: string
}

export interface TimeslotsBookingParams {
    dt_slot: string;
    count: number;
    duration: number;
    extra?: number;
    bypass?: boolean;
}

export interface Timeslot {
    dt_start: string,
    dt_end: string,
    max_capacity: number,
    max_excess: number,
    booked: number,
    vacancies: number,
    is_overbooked: boolean,
    base_duration: number,
    min_duration: number
}

export interface BookingSlot {
    slot: Timeslot,
    is_exact: boolean,
    has_seats: boolean
}

export interface BookingTime {
    time: string,
    date: string,
    duration: number,
    isExact: boolean,
    hasSeats: boolean
}

export interface TimeslotMapItem extends Timeslot {
    time: string,
    is_open: boolean,
    color: TColorSlot,
    selected: boolean,
    minuteBeginSlot: number,
    minuteEndSlot: number,
    [key: string]: string | boolean | TColorSlot | number;
}

export interface TimeslotsMap extends Array<any> {
    0: string,
    1: TimeslotMapItem[]
}


export interface TimeslotState {
    timeslots: Timeslot[],
    timeslotsMap: TimeslotsMap[],
    bookingTimes: BookingTime[],
    timesOptions: Option[],
    selectedTimeslot: TimeslotMapItem,
    openedTimeslots: TimeslotMapItem[]
    lastTimeUsed: Date,
    loading: boolean,
    error: any,
    loadingBookingSlots: boolean,
    errorBookingSlots: any
}

export interface UpdateTimeslotParams {
    first?: boolean
    last?: boolean
}