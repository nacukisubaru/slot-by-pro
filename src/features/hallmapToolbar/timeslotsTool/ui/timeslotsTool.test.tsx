import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { setTimeslotsMapState, setTimeslotsState, TimeslotMapItem, timeslotsReducer } from 'entities/toolbar/timeslots';
import { Provider } from 'react-redux';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TimeslotsTool } from './timeslotsTool';
import { MAIN_COLOR } from 'shared/consts/styleValues';

const store = configureStore({ reducer: { timeslotsReducer } });

const mockarray = [
    {
        "dt_start": "2024-06-14T12:00:00Z",
        "dt_end": "2024-06-14T12:15:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T12:15:00Z",
        "dt_end": "2024-06-14T12:30:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T12:30:00Z",
        "dt_end": "2024-06-14T12:45:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T12:45:00Z",
        "dt_end": "2024-06-14T13:00:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T13:00:00Z",
        "dt_end": "2024-06-14T13:15:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T13:15:00Z",
        "dt_end": "2024-06-14T13:30:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T13:30:00Z",
        "dt_end": "2024-06-14T13:45:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
    {
        "dt_start": "2024-06-14T13:45:00Z",
        "dt_end": "2024-06-14T14:00:00Z",
        "max_capacity": 12,
        "max_excess": 2,
        "booked": 0,
        "vacancies": 12,
        "is_overbooked": false
    },
];

const mockMap = [
    [
        "12",
        [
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
                "selected": false,
                "minuteBeginSlot": 0,
                "minuteEndSlot": 15,
                "color": "#80ED76"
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
                "color": "#80ED76"
            },
            {
                "dt_start": "2024-06-14T12:30:00Z",
                "dt_end": "2024-06-14T12:45:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "12:30",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 30,
                "minuteEndSlot": 45,
                "color": "#80ED76"
            },
            {
                "dt_start": "2024-06-14T12:45:00Z",
                "dt_end": "2024-06-14T13:00:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "12:45",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 45,
                "minuteEndSlot": 59,
                "color": "#80ED76"
            }
        ]
    ],
    [
        "13",
        [
            {
                "dt_start": "2024-06-14T13:00:00Z",
                "dt_end": "2024-06-14T13:15:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "13:00",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 0,
                "minuteEndSlot": 15,
                "color": "#80ED76"
            },
            {
                "dt_start": "2024-06-14T13:15:00Z",
                "dt_end": "2024-06-14T13:30:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "13:15",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 15,
                "minuteEndSlot": 30,
                "color": "#80ED76"
            },
            {
                "dt_start": "2024-06-14T13:30:00Z",
                "dt_end": "2024-06-14T13:45:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "13:30",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 30,
                "minuteEndSlot": 45,
                "color": "#80ED76"
            },
            {
                "dt_start": "2024-06-14T13:45:00Z",
                "dt_end": "2024-06-14T14:00:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "13:45",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 45,
                "minuteEndSlot": 59,
                "color": "#80ED76"
            }
        ]
    ]
];

describe('timeslotsTool', () => {
    
    beforeEach(() => {
        vi.resetAllMocks();
        if (global.IntersectionObserver) {
            global.IntersectionObserver.mockRestore();
        }
    });

    const mockIntersectionObserver = () => {
        global.IntersectionObserver = vi.fn().mockImplementation((callback, options) => {
            return {
              observe: (element) => {
                callback([{ isIntersecting: true, target: element }], this)
              },
              unobserve: vi.fn(),
              disconnect: vi.fn()
            }
          })

    }
  
    const changeDayMock = vi.fn();

    it('should open and close slots after click', async () => {
        mockIntersectionObserver();
        render(
            <Provider store={store}>
                <TimeslotsTool changeDay={changeDayMock} />
            </Provider>
        );

        await store.dispatch(setTimeslotsState(mockarray));
        await store.dispatch(setTimeslotsMapState(mockMap));

        const timeslots = screen.getByTestId('timeslots-scroll');
        const slotsBox = within(timeslots).getAllByTestId('slots-box');
        fireEvent.click(slotsBox[0]);

        const slots = within(slotsBox[0]).getAllByRole('slot-button');
        slots.map((slot, index) => {
            const slotsList: TimeslotMapItem[] = mockMap[0][1];
            expect(slot).toHaveTextContent(slotsList[index].time);
        })
       
        const slotTime = within(slotsBox[0]).getByText('12');
        fireEvent.click(slotTime);

        slots.map((slot) => {
            expect(slot).toHaveTextContent('');
        });
    })

    it('should open next slots and close previous slots after click', async () => {
        mockIntersectionObserver();
        render(
            <Provider store={store}>
                <TimeslotsTool changeDay={changeDayMock} />
            </Provider>
        );

        await store.dispatch(setTimeslotsState(mockarray));
        await store.dispatch(setTimeslotsMapState(mockMap));


        const timeslots = screen.getByTestId('timeslots-scroll');
        const slotsBox = within(timeslots).getAllByTestId('slots-box');

        fireEvent.click(slotsBox[0]);

        const slotsByFirst = within(slotsBox[0]).getAllByRole('slot-button');
        slotsByFirst.map((slot, index) => {
            const slotsList: TimeslotMapItem[] = mockMap[0][1];
            expect(slot).toHaveTextContent(slotsList[index].time);
        })

        fireEvent.click(slotsBox[1]);

        slotsByFirst.map((slot) => {
            expect(slot).toHaveTextContent('');
        });

        const slotsBySecound = within(slotsBox[1]).getAllByRole('slot-button');
        slotsBySecound.map((slot, index) => {
            const slotsList: TimeslotMapItem[] = mockMap[1][1];
            expect(slot).toHaveTextContent(slotsList[index].time);
        })
    })

    it('should select slot after click', async () => {
        mockIntersectionObserver();
        render(
            <Provider store={store}>
                <TimeslotsTool changeDay={changeDayMock} />
            </Provider>
        );

        await store.dispatch(setTimeslotsState(mockarray));
        await store.dispatch(setTimeslotsMapState(mockMap));

        const timeslots = screen.getByTestId('timeslots-scroll');
        const slotsBox = within(timeslots).getAllByTestId('slots-box');
        const slots = within(slotsBox[0]).getAllByRole('slot-button');
        fireEvent.click(slots[0]);
        //проверяем что если кликнуть на выбор слота не сработает если блок
        //слотов не открыт
        expect(slots[0]).not.toHaveStyle(`background: ${MAIN_COLOR}`);
        //кликаем на блок слотов и кликаем на кнопку слота тогда срабатываем
        fireEvent.click(slotsBox[0]);
        fireEvent.click(slots[0]);
        expect(slots[0]).toHaveStyle(`background: ${MAIN_COLOR}`);

        //при переключении на другой слот первый больше не подсвечивается
        fireEvent.click(slots[1]);

        expect(slots[1]).toHaveStyle(`background: ${MAIN_COLOR}`);
        expect(slots[0]).not.toHaveStyle(`background: ${MAIN_COLOR}`);
    })
})