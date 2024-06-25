import { screen, render, fireEvent  } from "@testing-library/react"

import { it, expect, describe } from 'vitest'
import { formatDateToDayMonthAndWeek, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { addDays } from "date-fns";
import { TimeLine } from "./timeLine";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { timeslotsReducer } from "entities/hallmapToolbar/timeslots";
import { Provider } from "react-redux"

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
            <Provider store={store}><TimeLine /></Provider>
        );
        const dateText = screen.getByRole("date-text");
        expect(dateText).toBeInTheDocument();
        fireEvent.click(dateText);
        
        let calendar = screen.getByRole("calendar");
        expect(calendar).toBeInTheDocument();
        expect(calendar).toHaveStyle(`display: 'block'`);

        fireEvent.click(dateText);
        calendar = screen.getByRole("calendar");
        expect(calendar).toHaveStyle(`display: 'none'`);
    });

    it('switch date in calendar', () => {
        render(   <Provider store={store}><TimeLine /></Provider>);
        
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
        render(   <Provider store={store}><TimeLine /></Provider>);
        
        const day = new Date();
        const nextDay = addDays(day, 1);
        const dayFormatBefore = formatDateToDayMonthAndWeek(day);
        const dayFormatAfter = formatDateToDayMonthAndWeek(nextDay);

        const iconButtons = screen.getAllByRole("icon-button");
        const forward = iconButtons[1];
        const back = iconButtons[0];

        fireEvent.click(forward);
        const dateTextAfterClick = screen.getByText(dayFormatAfter);
        expect(dateTextAfterClick).toBeInTheDocument();

        fireEvent.click(back);
        const dateTextBeforeClick = screen.getByText(dayFormatBefore);
        expect(dateTextBeforeClick).toBeInTheDocument();
    });
})