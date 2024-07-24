
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as utilsSwitchTime from '../lib/useCurrentTime';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { CurrentTimeSwitch } from './currentTimeSwitch';
import { configureStore } from '@reduxjs/toolkit';
import { timeslotsReducer } from 'entities/toolbar/timeslots';

vi.mock('../lib/useCurrentTime.ts', () => ({
    useCurrentTime: vi.fn()
}));

const makeStore = () => configureStore({
    reducer: {
        timeslotsReducer
    }
});

const store = makeStore();

describe('currentTimeSwitch', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it('should call setCurrentTime function after click', () => {
        const switchTime = vi.fn();
        //TO DO разобраться как типизировать эти моки или как их правильнее писать
        const useCurrentTime: any = utilsSwitchTime.useCurrentTime;
        useCurrentTime.mockReturnValue({
            setCurrentTime: vi.fn(switchTime),
            currentTimeText: '12:00'
        });

        render(
            <Provider store={store}>
                <CurrentTimeSwitch switchTime={vi.fn()} />
            </Provider>
        )

        const timeSwitch = screen.getByTestId('current-time-switch');
        const timeButton = within(timeSwitch).getByRole('time-button');
        fireEvent.click(timeButton);
        
        expect(useCurrentTime(vi.fn()).setCurrentTime).toHaveBeenCalled();
        expect(switchTime).toHaveBeenCalled();
    })

    it('should show time by mock data', () => {
        //TO DO разобраться как типизировать эти моки или как их правильнее писать
        const useCurrentTime: any = utilsSwitchTime.useCurrentTime;
        useCurrentTime.mockReturnValue({
            setCurrentTime: vi.fn(),
            currentTimeText: '12:00'
        });

        render(
            <Provider store={store}>
                <CurrentTimeSwitch switchTime={vi.fn()} />
            </Provider>
        )

        const timeSwitch = screen.getByTestId('current-time-switch');
        const timeButton = within(timeSwitch).getByRole('time-button');
        expect(timeButton).toHaveTextContent('12:00');
    })
})