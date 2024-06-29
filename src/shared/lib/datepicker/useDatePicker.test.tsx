import { renderHook, act } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { addDays, subDays } from "date-fns";
import { useDatePicker } from 'shared/lib/datepicker';

describe('useDatePicker', () => {
 
    it('open and close calendar', () => {

        const { result } = renderHook(useDatePicker);

        act(() => {
            result.current.openCalendar();
        });

        expect(result.current.isOpenCalendar).toBe(true);

        act(() => {
            result.current.openCalendar();
        });

        expect(result.current.isOpenCalendar).toBe(false);
    });

    it('next and previous date change', () => {

        const { result } = renderHook(useDatePicker);

        act(() => {
            result.current.nextDay();
        });

        const nextDate = addDays(new Date(), 1);
        const nextDateString = nextDate.toLocaleDateString();
        expect(result.current.selectedDate?.toLocaleDateString()).toBe(nextDateString);

        act(() => {
            result.current.prevDay();
        });

        const prevDate = subDays(nextDate, 1);
        const prevDateString = prevDate.toLocaleDateString();
        expect(result.current.selectedDate?.toLocaleDateString()).toBe(prevDateString);

    });

    it('select day and set day test', () => {

        const { result } = renderHook(useDatePicker);
        
        const nextDate = addDays(new Date(), 1);
        const nextDateString = nextDate.toLocaleDateString();

        act(() => {
            result.current.setDay(new Date());
        });

        console.log({date222: result.current.selectedDate})
        expect(result.current.selectedDate?.toLocaleDateString()).toBe(nextDateString);

        act(() => {
            result.current.setDay(new Date(), 'minus')
        });
 
        const prevDate = subDays(new Date(), 1).toLocaleDateString();
        expect(result.current.selectedDate?.toLocaleDateString()).toBe(prevDate);

        act(() => {
            result.current.setDay(new Date(), 'minus')
        });

        act(() => {
            result.current.selectDay(new Date())
        });

        expect(result.current.selectedDate?.toLocaleDateString()).toBe(new Date().toLocaleDateString());
    })

    it('select day and close', () => {
        const { result } = renderHook(useDatePicker);

        act(() => {
            result.current.openCalendar();
            result.current.selectDayAndCloseCalendar(subDays(new Date(), 1));
        });

        expect(result.current.isOpenCalendar).toBe(false);
        expect(result.current.selectedDate?.toLocaleDateString()).toBe(subDays(new Date(), 1).toLocaleDateString());
    })

    it('select days range and close', () => {
        const { result } = renderHook(useDatePicker);

        act(() => {
            result.current.openCalendar();
            result.current.selectDaysRangeAndCloseCalendar({from: subDays(new Date(), 1), to: new Date()})
        });

        expect(result.current.isOpenCalendar).toBe(false);

        const daysRange = result.current.daysRange;
        const from = daysRange && daysRange.from && daysRange.from.toLocaleDateString();
        const to = daysRange && daysRange.to && daysRange.to.toLocaleDateString();

        expect(from).toBe(subDays(new Date(), 1).toLocaleDateString());
        expect(to).toBe(new Date().toLocaleDateString());
    })

});

