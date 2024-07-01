
import { vi } from 'vitest'
import { screen, render, fireEvent, waitFor, within } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { configureStore } from "@reduxjs/toolkit";
import { getTimeslotByHours, getTimeslots, mockData, timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { TimeLine } from './timeLine';
import * as thunkQ from 'shared/api/thunkQuery';
import { formatTime } from 'shared/lib/time';
import { mockMapData } from 'entities/toolbar/timeslots/model/mock';
import { formatWithLocale } from 'shared/lib/datepicker/dateHelper';


const makeStore = () => configureStore({
    reducer: {
        timeslotsReducer
    }
});

const store = makeStore();



// vi.mock("shared/lib/time/useTime", () => ({
//     useTime: vi.fn().mockReturnValue({
//         time: new Date('2024-06-14T00:15:00Z'), 
//         formattedTime: '00:15'
//     })
// }));


   

describe('<Timeline />', () => {
    it('renders slots after axios click by date picker control button', async () => {
        render(
            <Provider store={store}>
                <TimeLine />
            </Provider>
        );

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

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

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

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

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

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

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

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

        vi.spyOn(thunkQ, 'thunkAxiosGet').mockResolvedValue(mockData);

        const datePickerInputComponent = screen.getByTestId('date-picker-input');
        const forward = within(datePickerInputComponent).getByRole('arrow-right-button');
        fireEvent.click(forward);

        const currentTimeSwitch = screen.getByTestId('current-time-switch');
        const timeButton = within(currentTimeSwitch).getByRole('time-button');    

        fireEvent.click(timeButton);
        
        await waitFor(() => {
            const mockHours = formatTime({byUtc: false}).hours;
         
            const testHour = within(screen.getByTestId('timeslots-scroll')).getByRole(`slot-button-${mockHours}:00`);
            expect(testHour).toHaveTextContent(`${mockHours}:00`);
        });
    })

});