
import { vi } from 'vitest'
import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { formatDateToDayMonthAndWeek } from "shared/lib/datepicker/dateHelper";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { DatePicker } from "./datePicker";
import { useDatePicker } from 'shared/lib/datepicker';

const makeStore = () => configureStore({
    reducer: {
        authReducer,
        timeslotsReducer
    }
});
const store = makeStore();

vi.mock("shared/lib/datepicker", () => ({
    useDatePicker: vi.fn().mockReturnValue({
        selectedDate: new Date('2024-06-14T11:34:09.758348Z'),
        isOpenCalendar: false,
        openCalendar: vi.fn(),
        selectDayAndCloseCalendar: vi.fn(),
        selectDay: vi.fn(),
        nextDay: vi.fn(),
        prevDay: vi.fn(),
    }),
}));

describe('<DatePickerInput />', () => {
    it('check function openCalendar calling by click', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );

        const dateText = screen.getByRole("date-text");
        expect(dateText).toBeInTheDocument();
        fireEvent.click(dateText);

        expect(useDatePicker().openCalendar).toHaveBeenCalled();
    });

    it('check function prevDay calling by click', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );

        const leftArrowButton = screen.getByRole('arrow-left-button');
        expect(leftArrowButton).toBeInTheDocument();
        fireEvent.click(leftArrowButton);

        expect(useDatePicker().prevDay).toHaveBeenCalled();
    });

    it('check function nextDay calling by click', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );

        const rightArrowButton = screen.getByRole('arrow-right-button');
        expect(rightArrowButton).toBeInTheDocument();
        fireEvent.click(rightArrowButton);

        expect(useDatePicker().nextDay).toHaveBeenCalled();
    });

   
    it('check function selectDayAndCloseCalendar calling by date selection', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );

        const dateElement = screen.getByRole("date-text");
        expect(dateElement).toBeInTheDocument();
        fireEvent.click(dateElement);

        const date = new Date();
        const dayToSelect = screen.getByText(date.getUTCDate()); 
        fireEvent.click(dayToSelect);

        expect(useDatePicker().selectDayAndCloseCalendar).toHaveBeenCalled();
    });

    it('check date text is 14 июня ПТ', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );
        
        const date = formatDateToDayMonthAndWeek(new Date('2024-06-14T11:34:09.758348Z'));
        expect(screen.getByRole("date-text")).toHaveTextContent(date);
    })
    
});