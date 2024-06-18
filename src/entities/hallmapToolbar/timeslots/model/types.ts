

interface TimeslotsParams {
    date_slot: string
}

interface Timeslot {
    dt_start: string,
    dt_end: string,
    max_capacity: number,
    max_excess: number,
    booked: number,
    vacancies: number,
    is_overbooked: boolean
}

interface TimeslotMapItem extends Timeslot {
    time: string,
    is_open: boolean
}

interface TimeslotsMap extends Array<any> {
    0: number,
    1: TimeslotMapItem[]
}

interface TimeslotsResponse {
    timeslots: Timeslot[]
}

interface TimeslotState {
    timeslots: Timeslot[],
    timeslotsMap: TimeslotsMap[],
    loading: boolean,
    error: any
}

interface UpdateTimeslotParams {
    first?: boolean
    last?: boolean
}