import { describe, it, expect } from 'vitest';
import { changeField, changeOpenFieldByHour, changeSelectedFieldBySlotTime } from './changeFields';
import { TimeslotMapItem, TimeslotsMap } from '../../model/types';
import { BOOKED_SLOT, FREE_SLOT } from 'shared/consts/styleValues';

const mockTimeslotsMap: TimeslotsMap[] = [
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
                dt_start: '',
                dt_end: '',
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

const mockTimeslotsMapWithSeveralSlots: TimeslotsMap[] = [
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

describe('changeField function', () => {
    it('should update the field value for all slots at a specific hour', () => {
        const hours = '10';
        const field = 'color';
        const fieldValue = BOOKED_SLOT;
        const updatedSlots = changeField(mockTimeslotsMap, field, fieldValue, hours);
        expect(updatedSlots).toEqual([
            {
                time: '10:00',
                is_open: true,
                color: BOOKED_SLOT,
                selected: false,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '',
                dt_end: '',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false
            },
        ]);
    });

    it('should update the field value for slots matching byField criteria', () => {
        const hours = '10';
        const field = 'selected';
        const fieldValue = true;
        const byFieldParams = { field: 'time', value: '10:00' };
        const updatedSlots = changeField(mockTimeslotsMap, field, fieldValue, hours, byFieldParams);
        expect(updatedSlots).toEqual([
            {
                time: '10:00',
                is_open: true,
                color: BOOKED_SLOT,
                selected: true,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '',
                dt_end: '',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false
            },
        ]);
    });


    it('should not update any slots if the hour does not match', () => {
        const hours = '11';
        const field = 'color';
        const fieldValue = 'blue';
        const updatedSlots = changeField(mockTimeslotsMap, field, fieldValue, hours);
        expect(updatedSlots).toEqual([
        ]);
    });

    it('should handle empty slots array for a given hour', () => {
        const hours = '10';
        const field = 'is_open';
        const fieldValue = false;
        const mockTimeslotsMapWithEmptySlots: TimeslotsMap[] = [
            [
                '10',
                [],
            ]
        ];
        const updatedSlots = changeField(mockTimeslotsMapWithEmptySlots, field, fieldValue, hours);
        expect(updatedSlots).toEqual([
        ]);
    });

    it('should throw an error if the field to update does not exist in the slot', () => {
        const hours = '10';
        const field = 'non_existent_field';
        const fieldValue = 'some_value';
        expect(() => {
            changeField(mockTimeslotsMap, field, fieldValue, hours);
        }).toThrowError();
    });



    it('returns false if the slot has an invalid date', () => {
        const slot: TimeslotMapItem = {
            dt_start: 'invalid date',
            dt_end: '',
            max_capacity: 0,
            max_excess: 0,
            booked: 0,
            vacancies: 0,
            is_overbooked: false,
            time: '',
            is_open: false,
            color: '#80ED76',
            selected: false,
            minuteBeginSlot: 0,
            minuteEndSlot: 0,
            base_duration: 0,
            min_duration: 0
        };

        const prevSlot: TimeslotMapItem = {
            dt_start: '2024-07-07T10:00:00Z', time: '10:00', selected: true,
            is_open: false,
            color: '#80ED76',
            minuteBeginSlot: 0,
            minuteEndSlot: 0,
            dt_end: '',
            max_capacity: 0,
            max_excess: 0,
            booked: 0,
            vacancies: 0,
            is_overbooked: false,
            base_duration: 0,
            min_duration: 0
        };
        const selected = true;

        const result = changeSelectedFieldBySlotTime(mockTimeslotsMap, slot, prevSlot, selected);
        expect(result).toBe(false);
    });

    // Тест на успешное изменение поля selected
    it('changes the selected field for the correct slot and time', () => {
        const slot: TimeslotMapItem = {
            dt_start: '2024-07-07T10:00:00Z', time: '10:00', selected: false,
            is_open: false,
            color: '#80ED76',
            minuteBeginSlot: 0,
            minuteEndSlot: 0,
            dt_end: '',
            max_capacity: 0,
            max_excess: 0,
            booked: 0,
            vacancies: 0,
            is_overbooked: false,
            base_duration: 0,
            min_duration: 0
        };
        const prevSlot: TimeslotMapItem = {
            dt_start: '2024-07-07T10:15:00Z', time: '10:15', selected: true,
            is_open: false,
            color: '#80ED76',
            minuteBeginSlot: 0,
            minuteEndSlot: 0,
            dt_end: '',
            max_capacity: 0,
            max_excess: 0,
            booked: 0,
            vacancies: 0,
            is_overbooked: false,
            base_duration: 0,
            min_duration: 0
        };
        const selected = true;

        // Предполагаем, что функции formatTime и getTimeslotByHours работают корректно
        const result = changeSelectedFieldBySlotTime(mockTimeslotsMapWithSeveralSlots, slot, prevSlot, selected);

        expect(result).toEqual([
            {
                time: '10:00',
                is_open: true,
                color: FREE_SLOT,
                selected: true,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T10:00:00Z',
                dt_end: '2024-07-07T10:15:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false
            },
            {
                time: '10:15',
                is_open: true,
                color: FREE_SLOT,
                selected: false,
                minuteBeginSlot: 600,
                minuteEndSlot: 660,
                dt_start: '2024-07-07T10:15:00Z',
                dt_end: '2024-07-07T10:25:00Z',
                max_capacity: 0,
                max_excess: 0,
                booked: 0,
                vacancies: 0,
                is_overbooked: false
            },
        ]);
    });

    it('sets is_open to true for all slots at the specified hour when is_open of first slot is true but secound is not true', () => {
        const hours = '11';
        const isOpen = true;

        changeOpenFieldByHour(mockTimeslotsMapWithSeveralSlots, hours, isOpen);
    
        const expectedSlotAt10 = {
            time: '10:00',
            is_open: false,
            color: FREE_SLOT, // Предполагаем, что FREE_SLOT это константа со значением 'free'
            selected: true,
            minuteBeginSlot: 600,
            minuteEndSlot: 660,
            dt_start: '2024-07-07T10:00:00Z',
            dt_end: '2024-07-07T10:15:00Z',
            max_capacity: 0,
            max_excess: 0,
            booked: 0,
            vacancies: 0,
            is_overbooked: false
        };

        const expectedSlotAt1015 = {
            ...expectedSlotAt10,
            time: '10:15',
            dt_start: '2024-07-07T10:15:00Z',
            dt_end: '2024-07-07T10:25:00Z',
            selected: false
        };

        const expectedSlotAt11 = {
            ...expectedSlotAt10,
            time: '11:00',
            is_open: true,
            dt_start: '2024-07-07T11:00:00Z',
            dt_end: '2024-07-07T11:15:00Z',
            selected: false
        };

        const expectedSlotAt1115 = {
            ...expectedSlotAt11,
            time: '11:15',
            dt_start: '2024-07-07T11:15:00Z',
            dt_end: '2024-07-07T11:25:00Z',
            selected: true
        };

        expect(mockTimeslotsMapWithSeveralSlots).toEqual([
            ['10', [expectedSlotAt10, expectedSlotAt1015]],
            ['11', [expectedSlotAt11, expectedSlotAt1115]]
        ]);

    });
});