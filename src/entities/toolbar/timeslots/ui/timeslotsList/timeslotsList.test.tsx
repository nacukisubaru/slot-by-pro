import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TimeslotsList } from './timeslotsList';
import { MAIN_COLOR } from 'shared/consts/styleValues';
import { TimeslotMapItem } from '../../model/types';

const mockSlots: TimeslotMapItem[] = [
    {
        "dt_start": "2024-06-14T12:00:00Z",
        "dt_end": "2024-06-14T12:15:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false,
        "time": "12:00",
        "is_open": true,
        "selected": false,
        "minuteBeginSlot": 0,
        "minuteEndSlot": 15,
        "color": "#80ED76",
        base_duration: 0,
        min_duration: 0
    },
    {
        "dt_start": "2024-06-14T12:15:00Z",
        "dt_end": "2024-06-14T12:30:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false,
        "time": "12:15",
        "is_open": true,
        "selected": false,
        "minuteBeginSlot": 15,
        "minuteEndSlot": 30,
        "color": "#80ED76",
        base_duration: 0,
        min_duration: 0
    },
];


const mockSlotsOpenFalse: TimeslotMapItem[] = [
    {
        "dt_start": "2024-06-14T12:00:00Z",
        "dt_end": "2024-06-14T12:15:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false,
        "time": "12:00",
        "is_open": false,
        "selected": true,
        "minuteBeginSlot": 0,
        "minuteEndSlot": 15,
        "color": "#80ED76",
        base_duration: 0,
        min_duration: 0
    },
    {
        "dt_start": "2024-06-14T12:15:00Z",
        "dt_end": "2024-06-14T12:30:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false,
        "time": "12:15",
        "is_open": false,
        "selected": false,
        "minuteBeginSlot": 15,
        "minuteEndSlot": 30,
        "color": "#80ED76",
        base_duration: 0,
        min_duration: 0
    },
];

describe('timeslotsList', () => {
    beforeEach(() => {
        // Сброс моков перед каждым тестом
        vi.resetAllMocks();
    });

    const openSlotsMock = vi.fn();
    const closeSlotsMock = vi.fn();
    const selectSlotMock = vi.fn();

    it('should render slots by array', () => {
        render(<TimeslotsList
            time={'12'}
            slots={mockSlots}
            openSlotsList={openSlotsMock}
            closeSlotsList={closeSlotsMock}
            selectSlot={selectSlotMock}
        />);

        const slotsBox = screen.getByTestId('slots-box');
        expect(slotsBox).toBeInTheDocument();
        const timeElement = within(slotsBox).getByRole('hour-12');
        expect(timeElement).toBeInTheDocument();
        expect(timeElement).toHaveTextContent('12');

        const slots = within(slotsBox).getAllByRole('slot-button');
        expect(slots[0]).toHaveTextContent('12:00');
    })

    it('should render closed slots by array and show selected slot', () => {
        render(<TimeslotsList
            time={'12'}
            slots={mockSlotsOpenFalse}
            openSlotsList={openSlotsMock}
            closeSlotsList={closeSlotsMock}
            selectSlot={selectSlotMock}
        />);


        const slotsBox = screen.getByTestId('slots-box');
        const slots = within(slotsBox).getAllByRole('slot-button');
        expect(slots[0]).toHaveTextContent('');
        expect(slots[0]).toHaveStyle(`background: ${MAIN_COLOR}`);
    })

    it('shoud call succesfuly mock function after click by slots and other', () => {
        render(<TimeslotsList
            time={'12'}
            slots={mockSlotsOpenFalse}
            openSlotsList={openSlotsMock}
            closeSlotsList={closeSlotsMock}
            selectSlot={selectSlotMock}
        />);

        const slotsBox = screen.getByTestId('slots-box');
        const timeElement = within(slotsBox).getByRole('hour-12');
        fireEvent.click(slotsBox);
        expect(openSlotsMock).toHaveBeenCalled();

        fireEvent.click(timeElement);
        expect(closeSlotsMock).toHaveBeenCalled();

        const slots = within(slotsBox).getAllByRole('slot-button');

        fireEvent.click(slots[0]);
        expect(selectSlotMock).toHaveBeenCalled();
    })

})