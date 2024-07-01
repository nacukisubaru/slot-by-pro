import { screen, render, fireEvent  } from "@testing-library/react"

import { it, expect, describe } from 'vitest'
import { formatDateToDaysRangeStr, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { addDays } from "date-fns";
import { DatePickerRange } from "./datePickerRange";

describe('<DatePickerRange />', () => {
    it('open and close calendar', () => {
        render(<DatePickerRange />);
        const dateInput = screen.getByRole("date-input");
        expect(dateInput).toBeInTheDocument();
        
        expect(screen.queryByRole("calendar")).not.toBeInTheDocument();
        fireEvent.click(dateInput);
        expect(screen.queryByRole("calendar")).toBeInTheDocument();
        fireEvent.click(dateInput);
        expect(screen.queryByRole("calendar")).not.toBeInTheDocument();
    });

    it('switch date in calendar', () => {
        // render(<DatePickerRange />);

        // const dateInput = screen.getByRole("date-input");
        // expect(dateInput).toBeInTheDocument();
        // fireEvent.click(dateInput);

        // const day = new Date();
        // const nextDay = addDays(day, 1);
        // const today = screen.getByText(formatWithLocale(day, `dd`));
        // const tomorrow = screen.getByText(formatWithLocale(nextDay, `dd`));

        // fireEvent.click(today);

        // const formatDateToday = formatDateToDaysRangeStr({
        //     from: day
        // });
       
        // const formatDateTomorrow = formatDateToDaysRangeStr({
        //     from: day,
        //     to: nextDay
        // });

        // const dateTodaySelect = screen.getByDisplayValue(formatDateToday);
        // expect(dateTodaySelect).toBeInTheDocument();

        // fireEvent.click(tomorrow);

        // const dateTomorrowSelect = screen.getByDisplayValue(formatDateTomorrow);
        // expect(dateTomorrowSelect).toBeInTheDocument();
    });


})