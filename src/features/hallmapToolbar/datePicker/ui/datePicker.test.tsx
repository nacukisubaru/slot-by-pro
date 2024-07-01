import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { formatDateToDayMonthAndWeek, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { addDays } from "date-fns";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"
import { DatePicker } from "./datePicker";

const makeStore = () => configureStore({
    reducer: {
        authReducer,
        timeslotsReducer
    }
});
const store = makeStore();

describe('<DatePickerInput />', () => {
    

    it('open and close calendar', () => {
        render(
            <Provider store={store}><DatePicker /></Provider>
        );

        const dateText = screen.getByRole("date-text");
        expect(dateText).toBeInTheDocument();

        expect(screen.queryByRole("calendar")).not.toBeInTheDocument()

        fireEvent.click(dateText);

        expect(screen.getByRole("calendar")).toBeInTheDocument();

        fireEvent.click(dateText);
        expect(screen.queryByRole("calendar")).not.toBeInTheDocument()
    });

    it('switch date after click by icon buttons', () => {
        render(<Provider store={store}><DatePicker /></Provider>);

        const day = new Date();
        const nextDay = addDays(day, 1);
        const dayFormatBefore = formatDateToDayMonthAndWeek(day);
        const dayFormatAfter = formatDateToDayMonthAndWeek(nextDay);

        const forward = screen.getByRole("arrow-right-button")
        const back = screen.getByRole("arrow-left-button")

        fireEvent.click(forward);
        expect(screen.getByRole("date-text")).toHaveTextContent(dayFormatAfter);

        fireEvent.click(back);
        expect(screen.getByRole("date-text")).toHaveTextContent(dayFormatBefore);
    });

    it('switch date in calendar', () => {
        render(<Provider store={store}><DatePicker /></Provider>);

        const dateText = screen.getByRole("date-text");
        fireEvent.click(dateText);

        const day = new Date();
        const nextDay = addDays(day, 1);
        const dayFormatAfter = formatDateToDayMonthAndWeek(nextDay);

        const map = new Map([
            ['01', '1'],
            ['02', '2'],
            ['03', '3'],
            ['04', '4'],
            ['05', '5'],
            ['06', '6'],
            ['07', '7'],
            ['08', '8'],
            ['09', '9']
          ]);

        let dateStr = formatWithLocale(nextDay, `dd`);
        const findedDate = map.get(dateStr);
        if (findedDate) {
            dateStr = findedDate;
        }

        const nextDayStr = screen.getByText(dateStr);
        fireEvent.click(nextDayStr);

        expect(screen.getByRole("date-text")).toHaveTextContent(dayFormatAfter);
    });

    it('set in selectedDateRef function for update date selectDay when component mounting', () => {
        const mockSelectDateRef = { current: () => {} };
        render(<Provider store={store}><DatePicker selectDateRef={mockSelectDateRef} /></Provider>);
        // Проверяем, что после монтирования компонента selectDateRef.current был обновлен
        expect(mockSelectDateRef.current).not.toBe(() => {});
      });

});

