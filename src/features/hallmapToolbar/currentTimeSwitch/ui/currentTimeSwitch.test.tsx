
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as utilsSwitchTime from '../lib/useCurrentTime';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { CurrentTimeSwitch } from './currentTimeSwitch';
import { useCurrentTime } from '../lib/useCurrentTime';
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
        utilsSwitchTime.useCurrentTime.mockReturnValue({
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

    it('should call setCurrentTime function after click', () => {
        utilsSwitchTime.useCurrentTime.mockReturnValue({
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