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

interface TimeslotsResponse {
    timeslots: Timeslot[]
}

interface TimeslotState {
    timeslots: Timeslot[]
    loading: boolean
    error: any
}