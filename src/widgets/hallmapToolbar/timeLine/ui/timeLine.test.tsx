
import { vi } from 'vitest'
import { screen, render, fireEvent, waitFor, within } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { configureStore } from "@reduxjs/toolkit";
import { getTimeslots, timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { TimeLine } from './timeLine';
import { formatWithLocale } from 'shared/lib/datepicker/dateHelper';
import * as thunkQ from 'shared/api/thunkQuery';

const makeStore = () => configureStore({
    reducer: {
        timeslotsReducer
    }
});

const store = makeStore();

window.HTMLElement.prototype.scrollIntoView = function() {};   

vi.mock('shared/lib/time/useTime.ts', () => {
    const dateMock = new Date();
    dateMock.setHours(12);
    dateMock.setMinutes(0)

    return {
        useTime: vi.fn().mockReturnValue({
            formattedTime: { hours: '12', timeWithSec: '12:00:00' },
            time: dateMock
        })
    }
});


describe('<Timeline />', () => {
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
        "is_overbooked": false,
        "time": "12:45",
        "is_open": false,
        "selected": false,
        "minuteBeginSlot": 45,
        "minuteEndSlot": 59,
        "color": "#80ED76"
    }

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
    ]
    ];

    it('renders slots after axios click by date picker control button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const forward = within(datePickerInputComponent).getByRole('arrow-right-button');
        fireEvent.click(forward);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });


        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const date = new Date();
        const dayToSelect = screen.getByText(date.getUTCDate());
        fireEvent.click(dayToSelect);


        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });

    });

    it('renders slots after axios click by date picker control button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const back = within(datePickerInputComponent).getByRole('arrow-left-button');

        fireEvent.click(back);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });
    })

    it('renders slots after axios click by date picker control button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const date = new Date();
        const dayToSelect = screen.getByText(date.getUTCDate());
        fireEvent.click(dayToSelect);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray );

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });
    })

    it('renders slots after getTimeslots action is dispatched', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const args = { date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd') };
        store.dispatch(getTimeslots(args));

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray );
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
        })
    });

    // it('renders slots after click by time button', async () => {
    //     render(
    //         <Provider store={store}>
    //             <TimeLine />
    //         </Provider>
    //     );
        
    //     vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

    //     const datePickerInputComponent = screen.getByTestId('date-picker-input');
    //     const forward = within(datePickerInputComponent).getByRole('arrow-right-button');
    //     fireEvent.click(forward);

    //     const currentTimeSwitch = screen.getByTestId('current-time-switch');
    //     const timeButton = within(currentTimeSwitch).getByRole('time-button');    
       
    //     fireEvent.click(timeButton);
        
    //     await waitFor(() => {
    //         console.log({ttt: timeButton.textContent})
    //         const testHour = within(screen.getByTestId('timeslots-scroll')).getByRole(`slot-button-12:00`);
    //         expect(testHour).toHaveTextContent(`12:00`);
    //     });
    // })

});