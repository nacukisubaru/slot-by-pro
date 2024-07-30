import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mappingTimeslots } from './mappingTimeslots';
import { Timeslot } from '../../model/types';
import { FREE_SLOT } from 'shared/consts/styleValues';

// Мок функции formatTime
const mockFormatTime = vi.fn();

vi.mock('./pathTo/formatTime', () => ({
    formatTime: mockFormatTime,
}));

describe('mappingTimeslots', () => {
    beforeEach(() => {
        // Очистка моков перед каждым тестом
        mockFormatTime.mockClear();
    });

    it('shoud return empty array if timeslots is empty', () => {
        const result = mappingTimeslots([]);
        expect(result).toEqual([]);
    });

    it('shoud correctly map timeslots', () => {
        mockFormatTime.mockImplementation(({ time }) => {
            return { hours: time.split('T')[1].split(':')[0] };
        });

        const timeslots = [
            {
                "dt_start": "2024-06-14T00:00:00Z",
                "dt_end": "2024-06-14T00:15:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T00:15:00Z",
                "dt_end": "2024-06-14T00:30:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T00:30:00Z",
                "dt_end": "2024-06-14T00:45:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T00:45:00Z",
                "dt_end": "2024-06-14T01:00:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T01:00:00Z",
                "dt_end": "2024-06-14T01:15:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T01:15:00Z",
                "dt_end": "2024-06-14T01:30:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T01:30:00Z",
                "dt_end": "2024-06-14T01:45:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T01:45:00Z",
                "dt_end": "2024-06-14T02:00:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
        ];

        const expectedMap = [
            [
                "00",
                [
                    {
                        "dt_start": "2024-06-14T00:00:00Z",
                        "dt_end": "2024-06-14T00:15:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "00:00",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 0,
                        "minuteEndSlot": 15,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T00:15:00Z",
                        "dt_end": "2024-06-14T00:30:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "00:15",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 15,
                        "minuteEndSlot": 30,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T00:30:00Z",
                        "dt_end": "2024-06-14T00:45:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "00:30",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 30,
                        "minuteEndSlot": 45,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T00:45:00Z",
                        "dt_end": "2024-06-14T01:00:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "00:45",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 45,
                        "minuteEndSlot": 59,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    }
                ]
            ],
            [
                "01",
                [
                    {
                        "dt_start": "2024-06-14T01:00:00Z",
                        "dt_end": "2024-06-14T01:15:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "01:00",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 0,
                        "minuteEndSlot": 15,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T01:15:00Z",
                        "dt_end": "2024-06-14T01:30:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "01:15",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 15,
                        "minuteEndSlot": 30,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T01:30:00Z",
                        "dt_end": "2024-06-14T01:45:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "01:30",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 30,
                        "minuteEndSlot": 45,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T01:45:00Z",
                        "dt_end": "2024-06-14T02:00:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "01:45",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 45,
                        "minuteEndSlot": 59,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    }
                ]
            ]
        ];

        const result = mappingTimeslots(timeslots);
        expect(result).toEqual(expectedMap);
    });

    it('should return an empty array for incorrect data in timeslots', () => {
        //incorrect date
        let invalidTimeslots: Timeslot[] = [
            {
                dt_start: 'incorrect data', booked: 0, is_overbooked: false, vacancies: 3,
                dt_end: '',
                max_capacity: 0,
                max_excess: 0,
                base_duration: 0,
                min_duration: 0
            },
        ];

        let result = mappingTimeslots(invalidTimeslots);
        expect(result).toEqual([]);

        //without dt_end
        invalidTimeslots = [
            {
                dt_start: '2024-07-07T09:00:00', booked: 0, is_overbooked: false, vacancies: 3,
                dt_end: '',
                max_capacity: 0,
                max_excess: 0,
                base_duration: 0,
                min_duration: 0
            },
        ];

        result = mappingTimeslots(invalidTimeslots);
        expect(result).toEqual([]);

        //without dt_start
        invalidTimeslots = [
            {
                dt_start: '', booked: 0, is_overbooked: false, vacancies: 3,
                dt_end: '2024-07-07T09:00:00',
                max_capacity: 0,
                max_excess: 0,
                base_duration: 0,
                min_duration: 0
            },
        ];

        result = mappingTimeslots(invalidTimeslots);
        expect(result).toEqual([]);

    });

    it('should correctly handle the edge case with a single element in timeslots', () => {
        mockFormatTime.mockImplementation(({ time }) => {
            return { hours: time.split('T')[1].split(':')[0] };
        });

        const singleTimeslot: Timeslot[] = [
            {
                "dt_start": "2024-06-14T00:00:00Z",
                "dt_end": "2024-06-14T00:15:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                base_duration: 0,
                min_duration: 0
            },
        ];

        const expectedSingleResult = [
            ['00', [
                {
                    ...singleTimeslot[0],
                    color: FREE_SLOT,
                    is_open: false,
                    minuteBeginSlot: 0,
                    minuteEndSlot: 59,
                    selected: false,
                    time: "00:00",
                },
            ]],
        ];

        const singleResult = mappingTimeslots(singleTimeslot);
        expect(singleResult).toEqual(expectedSingleResult);
    });



});