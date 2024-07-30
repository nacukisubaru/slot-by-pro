import { FREE_SLOT } from "shared/consts/styleValues";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { getTimeslotByField, getTimeslotByHours, getTimeslotByMinutesRange } from "./findTimeslots";

const expectedSlotFor10 = {
    time: '10:00',
    is_open: true,
    color: FREE_SLOT,
    selected: false,
    minuteBeginSlot: 600,
    minuteEndSlot: 660,
    dt_start: '2024-07-07T10:00:00Z',
    dt_end: '2024-07-07T10:15:00Z',
    max_capacity: 0,
    max_excess: 0,
    booked: 0,
    vacancies: 0,
    is_overbooked: false,
    base_duration: 0,
    min_duration: 0
};

const expectedSlotFor1015 = {
    time: '10:15',
    is_open: true,
    color: FREE_SLOT,
    selected: true,
    minuteBeginSlot: 600,
    minuteEndSlot: 660,
    dt_start: '2024-07-07T10:15:00Z',
    dt_end: '2024-07-07T10:25:00Z',
    max_capacity: 0,
    max_excess: 0,
    booked: 0,
    vacancies: 0,
    is_overbooked: false,
    base_duration: 0,
    min_duration: 0
};
const timeslotsMapItems: TimeslotMapItem[] = [
    {
        time: '10:00',
        is_open: true,
        color: FREE_SLOT,
        selected: false,
        minuteBeginSlot: 600,
        minuteEndSlot: 660,
        dt_start: '2024-07-07T10:00:00Z',
        dt_end: '2024-07-07T10:15:00Z',
        max_capacity: 0,
        max_excess: 0,
        booked: 0,
        vacancies: 0,
        is_overbooked: false,
        base_duration: 0,
        min_duration: 0
    },
    {
        time: '10:15',
        is_open: true,
        color: FREE_SLOT,
        selected: true,
        minuteBeginSlot: 600,
        minuteEndSlot: 660,
        dt_start: '2024-07-07T10:15:00Z',
        dt_end: '2024-07-07T10:25:00Z',
        max_capacity: 0,
        max_excess: 0,
        booked: 0,
        vacancies: 0,
        is_overbooked: false,
        base_duration: 0,
        min_duration: 0
    },
];

const timeslotsMap: TimeslotsMap[] = [
    [
        '10',
        [
            {
                time: '10:00',
                is_open: true,
                color: FREE_SLOT,
                selected: false,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T10:00:00Z',
                dt_end: '2024-07-07T10:15:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false,
                base_duration: 0,
                min_duration: 0
            },
            {
                time: '10:15',
                is_open: true,
                color: FREE_SLOT,
                selected: true,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T10:15:00Z',
                dt_end: '2024-07-07T10:25:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false,
                base_duration: 0,
                min_duration: 0
            },
        ],
    ],
    [
        '11',
        [
            {
                time: '11:00',
                is_open: false,
                color: FREE_SLOT,
                selected: false,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T11:00:00Z',
                dt_end: '2024-07-07T11:15:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false,
                base_duration: 0,
                min_duration: 0
            },
            {
                time: '11:15',
                is_open: false,
                color: FREE_SLOT,
                selected: true,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T11:15:00Z',
                dt_end: '2024-07-07T11:25:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false,
                base_duration: 0,
                min_duration: 0
            },
        ],
    ]
];

it('returns the timeslot with the specified field value', () => {
    const field = 'time';
    const value = '10:00';

    const result = getTimeslotByField(timeslotsMapItems, field, value);

    expect(result).toEqual(expectedSlotFor10);
});

it('returns false if no timeslot has the specified field value', () => {
    const field = 'time';
    const value = '12:00'; // Значение, которого нет в timeslotsMap

    const result = getTimeslotByField(timeslotsMapItems, field, value);

    expect(result).toBe(false);
});

it('works with different data types for value', () => {
    const field = 'selected';
    const value = true; // Булево значение

    const result = getTimeslotByField(timeslotsMapItems, field, value);

    expect(result).toEqual(expectedSlotFor1015);
});



describe('getTimeslotByHours', () => {
    it('returns the array of timeslots for the specified hours', () => {
        const hours = '10';
        const expectedSlots = timeslotsMapItems;

        const result = getTimeslotByHours(timeslotsMap, hours);

        expect(result).toEqual(expectedSlots);
    });

    it('returns false if no timeslots are found for the specified hours', () => {
        const hours = '12';

        const result = getTimeslotByHours(timeslotsMap, hours);

        expect(result).toBe(false);
    });
});

describe('getTimeslotByMinutesRange', () => {

    it('returns the timeslot for the specified minute range', () => {
        const timeslotsMap: any = [
            { id: 1, minuteBeginSlot: 0, minuteEndSlot: 15, details: 'Slot 1' },
            { id: 2, minuteBeginSlot: 15, minuteEndSlot: 30, details: 'Slot 2' },
            { id: 3, minuteBeginSlot: 45, minuteEndSlot: 57, details: 'Slot 3' },
        ];
        const time = new Date('2024-07-07T08:10:00Z')
        const expectedSlot = { id: 1, minuteBeginSlot: 0, minuteEndSlot: 15, details: 'Slot 1' };

        const result = getTimeslotByMinutesRange(timeslotsMap, time);

        expect(result).toEqual(expectedSlot);
    });


    it('returns false if no timeslot is found for the specified minute', () => {
        const timeslotsMap: any = [
            { id: 1, minuteBeginSlot: 0, minuteEndSlot: 15, details: 'Slot 1' },
            { id: 2, minuteBeginSlot: 15, minuteEndSlot: 30, details: 'Slot 2' },
            { id: 3, minuteBeginSlot: 45, minuteEndSlot: 57, details: 'Slot 3' },
        ];
        
        const time = new Date('2024-07-07T08:31:00Z');
        const result = getTimeslotByMinutesRange(timeslotsMap, time);

        expect(result).toBe(false);
    });

});
