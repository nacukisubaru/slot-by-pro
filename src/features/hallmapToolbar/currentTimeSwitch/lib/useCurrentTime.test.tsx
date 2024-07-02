import { describe, it, expect, vi, beforeEach } from 'vitest';

import * as timeUtils from 'shared/lib/time';
import * as reduxHooks from 'shared/lib/store';
import * as timeslotSelectors from 'entities/toolbar/timeslots';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useCurrentTime } from './useCurrentTime';
import { Provider } from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { mockData } from 'entities/toolbar/timeslots';
import { mockMapData } from 'entities/toolbar/timeslots/model/mock';
import { mappingTimeslots } from 'entities/toolbar/timeslots/lib/helpers/mappingTimeslots';

// Мокаем зависимости
vi.mock('shared/lib/store', () => ({
    useAppDispatch: vi.fn(),
    useAppSelector: vi.fn()
}));

vi.mock('shared/lib/time/useTime.ts', () => ({
    // formatTime: vi.fn(),
    //getDiffBetweenDates: vi.fn(),
    useTime: vi.fn()
}));

vi.mock('entities/toolbar/timeslots', () => ({
    getTimeslotByHours: vi.fn(),
    getTimeslotByMinutesRange: vi.fn(),
    openSlots: vi.fn(),
    selectLastTimeUse: vi.fn(),
    selectTimeslots: vi.fn(),
    selectTimeslotsMap: vi.fn()
}));


describe('useCurrentTime', () => {
    beforeEach(() => {
        // Сброс моков перед каждым тестом
        vi.resetAllMocks();
    });

    let timeMock = new Date();
    const switchTimeMock = vi.fn();
    const dispatchMock = vi.fn(() => Promise.resolve());
    reduxHooks.useAppDispatch.mockReturnValue(dispatchMock);

    it('should perform actions on useEffect call', async () => {

        const formattedTimeMock = { hours: '00', timeWithSec: '00:00:00' };

        timeUtils.useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: timeMock
        });

        renderHook(() => useCurrentTime(switchTimeMock));
        expect(switchTimeMock).toHaveBeenCalled();
    });

    it('should perform actions on useEffect call', async () => {

        reduxHooks.useAppSelector.mockImplementation((selector) => {
            if (selector === timeslotSelectors.selectTimeslots) {
                return [
                    {
                        "dt_start": `2024-06-14T00:00:00Z`,
                        "dt_end": `2024-06-14T00:15:00Z`,
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false
                    },
                    {
                        "dt_start": `2024-06-14T00:15:00Z`,
                        "dt_end": `2024-06-14T00:30:00Z`,
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false
                    },
                ]

            }
            return undefined;
        });

        const formattedTimeMock = { hours: '10', timeWithSec: '10:00:00' };

        reduxHooks.useAppDispatch.mockReturnValue(dispatchMock);
        timeUtils.useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: timeMock
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));

        await act(async () => {
            result.current.setCurrentTime();
        });


        expect(dispatchMock).toHaveBeenCalled();
        expect(switchTimeMock).toHaveBeenCalled();
    })

    it('should perform actions on useEffect call', async () => {
        const formattedTimeMock = { hours: '10', timeWithSec: '10:00:00' };

        timeUtils.useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: timeMock
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));
        expect(result.current.currentTimeText).toEqual('10:00');
    })


    // it('should perform actions on useEffect call', async () => {

    //     const mockSlots = [
    //         {
    //             "dt_start": `2024-06-14T10:00:00Z`,
    //             "dt_end": `2024-06-14T10:15:00Z`,
    //             "max_capacity": 12,
    //             "max_excess": 2,
    //             "booked": 0,
    //             "vacancies": 12,
    //             "is_overbooked": false
    //         },
    //         {
    //             "dt_start": `2024-06-14T10:15:00Z`,
    //             "dt_end": `2024-06-14T10:30:00Z`,
    //             "max_capacity": 12,
    //             "max_excess": 2,
    //             "booked": 0,
    //             "vacancies": 12,
    //             "is_overbooked": false
    //         },
    //     ];

    //     reduxHooks.useAppSelector.mockImplementation((selector) => {
    //         if (selector === timeslotSelectors.selectTimeslots) {
    //             return mockSlots;

    //         } else if (selector === timeslotSelectors.selectTimeslotsMap) {
    //             return mappingTimeslots(mockSlots);
    //         }
    //         return undefined;
    //     });


    //     const formattedTimeMock = { hours: '10', timeWithSec: '10:00:00' };

    //     const dateMock = new Date();
    //     dateMock.setHours(10);
    //     dateMock.setMinutes(15);

    //     timeUtils.useTime.mockReturnValue({
    //         formattedTime: formattedTimeMock,
    //         time: dateMock
    //     });

       
    //     const { result } = renderHook(() => useCurrentTime(switchTimeMock));
    //     expect(result.current.currentTimeText).toEqual('10:00');
    // })

});