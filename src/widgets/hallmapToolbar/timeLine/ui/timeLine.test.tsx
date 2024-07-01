
import { vi } from 'vitest'
import { screen, render, fireEvent, waitFor, within } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { configureStore } from "@reduxjs/toolkit";
import { getTimeslots, mockData, timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { TimeLine } from './timeLine';
import * as thunkQ from 'shared/api/thunkQuery';
import { formatWithLocale } from 'shared/lib/datepicker/dateHelper';
import { mockMapData } from 'entities/toolbar/timeslots/model/mock';

const makeStore = () => configureStore({
    reducer: {
        timeslotsReducer
    }
});

const store = makeStore();

vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

describe('<Timeline />', () => {
    it('renders slots after axios click by date picker control button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const forward = within(datePickerInputComponent).getByRole('arrow-right-button');
        fireEvent.click(forward);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();

            // const slotButtons = within(timeslots).getAllByRole('slot-button');
            // expect(slotButtons[0]).toHaveTextContent('12:00');
        });


        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const date = new Date();
        const dayToSelect = screen.getByText(date.getUTCDate());
        fireEvent.click(dayToSelect);


        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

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

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const back = within(datePickerInputComponent).getByRole('arrow-left-button');

        fireEvent.click(back);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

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

        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const date = new Date();
        const dayToSelect = screen.getByText(date.getUTCDate());
        fireEvent.click(dayToSelect);

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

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

        const args = { date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd') };
        store.dispatch(getTimeslots(args));

        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
        })
    });

    it('renders slots after click by time button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const forward = within(datePickerInputComponent).getByRole('arrow-right-button');
        fireEvent.click(forward);

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue([
            {
                "dt_start": "2024-06-14T00:15:00Z",
                "dt_end": "2024-06-14T00:30:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false
            },
        ]);

        const currentTimeSwitch = screen.getByTestId('current-time-switch');
        const timeButton = within(currentTimeSwitch).getByRole('time-button');
        fireEvent.click(timeButton);
        
        
        await waitFor(() => {
            expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
            expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

            const timeslots = screen.getByTestId('timeslots-list');
            expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
        });
    })

    // it('renders slots after click by time button', async () => {
    //     render(
    //         <Provider store={store}>
    //             <TimeLine />
    //         </Provider>
    //     );

    //     const currentTimeSwitch = screen.getByTestId('current-time-switch');
    //     const timeButton = within(currentTimeSwitch).getByRole('time-button');
    
    //     const slots = screen.getByTestId('timeslots-list');
    //     const hourSlot = within(slots).getByRole('hour-00-open');

    //     fireEvent.click(hourSlot);

    //     fireEvent.click(timeButton);

    //     screen.getBy
        
    //     await waitFor(() => {
    //         expect(store.getState().timeslotsReducer.timeslotsMap).toEqual(mockMapData);
    //         expect(store.getState().timeslotsReducer.timeslots).toEqual(mockData);

    //         const timeslots = screen.getByTestId('timeslots-list');
    //         expect(within(timeslots).getByRole('hour-12')).toBeInTheDocument();
    //     });
    // })
   

});