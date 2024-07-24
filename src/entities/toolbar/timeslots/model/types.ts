import { TColorSlot } from "shared/types/stylesTypes"


export interface TimeslotsParams {
    date_slot: string
}

export interface Timeslot {
    dt_start: string,
    dt_end: string,
    max_capacity: number,
    max_excess: number,
    booked: number,
    vacancies: number,
    is_overbooked: boolean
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
    selectedTimeslot: TimeslotMapItem,
    openedTimeslots: TimeslotMapItem[]
    lastTimeUsed: Date,
    loading: boolean,
    error: any
}

export interface UpdateTimeslotParams {
    first?: boolean
    last?: boolean
}