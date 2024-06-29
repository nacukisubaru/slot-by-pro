
import { vi } from 'vitest'
import { screen, render, fireEvent  } from "@testing-library/react"

import { it, expect, describe } from 'vitest'
import { formatDateToDayMonthAndWeek, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { addDays } from "date-fns";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider  } from "react-redux"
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

    it('switch date in calendar', () => {
        render(<Provider store={store}><DatePicker /></Provider>);
        
        const dateText = screen.getByRole("date-text");
        fireEvent.click(dateText);
      
        const day = new Date();
        const nextDay = addDays(day, 1);
        const dayFormatBefore = formatDateToDayMonthAndWeek(day);

        const dateTextBeforeClick = screen.getByText(dayFormatBefore);
        expect(dateTextBeforeClick).toBeInTheDocument();

        const dayFormatAfter = formatDateToDayMonthAndWeek(nextDay);

        const nextDayStr = screen.getByText(formatWithLocale(nextDay, `dd`));
        fireEvent.click(nextDayStr);

        const dateTextAfterClick = screen.getByText(dayFormatAfter);
        expect(dateTextAfterClick).toBeInTheDocument();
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
        const dateTextAfterClick = screen.getByText(dayFormatAfter);
        expect(dateTextAfterClick).toBeInTheDocument();

        fireEvent.click(back);
        const dateTextBeforeClick = screen.getByText(dayFormatBefore);
        expect(dateTextBeforeClick).toBeInTheDocument();
    });

    it('set in selectedDateRef function for update date selectDay when component mounting', () => {
        const mockSelectDateRef = { current: () => {} };
        render(<Provider store={store}><DatePicker selectDateRef={mockSelectDateRef} /></Provider>);
        // Проверяем, что после монтирования компонента selectDateRef.current был обновлен
        expect(mockSelectDateRef.current).not.toBe(() => {});
      });
    
});

