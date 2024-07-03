
import { vi } from 'vitest'
import { screen, render, fireEvent, waitFor, within } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { configureStore } from "@reduxjs/toolkit";
import { getTimeslots, openSlots, setTimeslotsMapState, setTimeslotsState, timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { TimeLine } from './timeLine';
import { formatWithLocale } from 'shared/lib/datepicker/dateHelper';
import * as thunkQ from 'shared/api/thunkQuery';
import * as timeUtils from 'shared/lib/time';

const makeStore = () => configureStore({
    reducer: {
        timeslotsReducer
    }
});

const store = makeStore();

window.HTMLElement.prototype.scrollIntoView = function () { };
vi.mock('shared/lib/time/useTime.ts', () => ({
    useTime: vi.fn()
}));

describe('<Timeline />', () => {
    beforeEach(() => {
        vi.resetAllMocks();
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

    const dateMock = new Date();
    dateMock.setHours(12);
    dateMock.setMinutes(0)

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
        timeUtils.useTime.mockReturnValue({
            formattedTime: { hours: '12', timeWithSec: '12:00:00' },
            time: dateMock
        });
        
        mockIntersectionObserver();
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
    });

    it('renders slots after axios click by date picker control button', async () => {

        timeUtils.useTime.mockReturnValue({
            formattedTime: { hours: '12', timeWithSec: '12:00:00' },
            time: dateMock
        });

        mockIntersectionObserver();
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
        timeUtils.useTime.mockReturnValue({
            formattedTime: { hours: '12', timeWithSec: '12:00:00' },
            time: dateMock
        });

        mockIntersectionObserver();
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const dayToSelect = within(datePickerInputComponent).getByText('14');
        fireEvent.click(dayToSelect);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });
    })

    it('renders slots after getTimeslots action is dispatched', async () => {
        timeUtils.useTime.mockReturnValue({
            formattedTime: { hours: '12', timeWithSec: '12:00:00' },
            time: dateMock
        });
        
        mockIntersectionObserver();
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

        const args = { date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd') };
        await store.dispatch(getTimeslots(args));

        expect(store.getState().timeslotsReducer.timeslots).toEqual(mockarray);
        expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMap);
    });

    // it('renders slots after click by time button', async () => {
    //     timeUtils.useTime.mockReturnValue({
    //         formattedTime:  { hours: '12', timeWithSec: '12:00:00' },
    //         time: dateMock
    //     });

    //     render(
    //         <Provider store={store}>
    //             <TimeLine />
    //         </Provider>
    //     );

    //     //vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockarray);

    //     await store.dispatch(setTimeslotsState(mockarray))
    //     await store.dispatch(setTimeslotsMapState(mockMap))

    //     const currentTimeSwitch = screen.getByTestId('current-time-switch');
    //     const timeButton = within(currentTimeSwitch).getByRole('time-button');    

    //     fireEvent.click(timeButton);

    //     await waitFor(() => {
    //       //  console.log({sttroe: store.getState().timeslotsReducer.timeslotsMap[0][1]})
    //         const testHour = within(screen.getByTestId('timeslots-scroll')).getByRole(`slot-button-12:00`);
    //         expect(testHour).toHaveTextContent(`12:00`);
    //     });
    // })
});