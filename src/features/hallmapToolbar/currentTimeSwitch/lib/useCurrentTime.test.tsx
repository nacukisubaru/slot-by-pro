import { describe, it, expect, vi, beforeEach } from 'vitest';

import * as timeUtils from 'shared/lib/time';
import * as reduxHooks from 'shared/lib/store';
import * as timeslotSelectors from 'entities/toolbar/timeslots';
import { act, renderHook } from '@testing-library/react';
import { useCurrentTime } from './useCurrentTime';

// Мокаем зависимости
vi.mock('shared/lib/store', () => ({
    useAppDispatch: vi.fn(),
    useAppSelector: vi.fn()
}));

vi.mock('shared/lib/time/useTime.ts', () => ({
    useTime: vi.fn()
}));

describe('useCurrentTime', () => {
    beforeEach(() => {
        // Сброс моков перед каждым тестом
        vi.resetAllMocks();
    });

    const timeMock = new Date();
    const switchTimeMock = vi.fn();
    const dispatchMock = vi.fn(() => Promise.resolve());
    //TO DO разобраться как типизировать эти моки или как их правильнее писать
    const dispatch: any = reduxHooks.useAppDispatch;
    dispatch.mockReturnValue(dispatchMock);

    it('should perform actions on useEffect call', async () => {

        const formattedTimeMock = { hours: '00', timeWithSec: '00:00:00' };
        const useTime: any = timeUtils.useTime; 
        useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: timeMock
        });

        renderHook(() => useCurrentTime(switchTimeMock));
        expect(switchTimeMock).toHaveBeenCalled();
    });

    const mockarray = [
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
    ];

    const mockMap =[
        [
            "00",
            [
                {
                    "dt_start": "2024-06-14T00:00:00Z",
                    "dt_end": "2024-06-14T00:15:00Z",
                    "max_capacity": 12,
                    "max_excess": 2,
                    "booked": 0,
                    "vacancies": 12,
                    "is_overbooked": false,
                    "time": "00:00",
                    "is_open": false,
                    "selected": false,
                    "minuteBeginSlot": 0,
                    "minuteEndSlot": 15,
                    "color": "#80ED76"
                },
                {
                    "dt_start": "2024-06-14T00:15:00Z",
                    "dt_end": "2024-06-14T00:30:00Z",
                    "max_capacity": 12,
                    "max_excess": 2,
                    "booked": 0,
                    "vacancies": 12,
                    "is_overbooked": false,
                    "time": "00:15",
                    "is_open": false,
                    "selected": false,
                    "minuteBeginSlot": 15,
                    "minuteEndSlot": 30,
                    "color": "#80ED76"
                },
            ]
        ]
    ];

    const mockDateTime = ({
        hoursStr = '00',
        hours = 0,
        minutes = 0,
        timeWithSec = '00:00:00'
    }) => {
        const formattedTimeMock = { hours: hoursStr, timeWithSec };
        const dateMock = new Date();
        dateMock.setHours(hours);
        dateMock.setMinutes(minutes)
        //TO DO разобраться как типизировать эти моки или как их правильнее писать
        const dispatch: any = reduxHooks.useAppDispatch;
        dispatch.mockReturnValue(dispatchMock);
        const useTime: any = timeUtils.useTime;

        return useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: dateMock
        });
        
    }

    const mockSelectors = () => {
        //TO DO разобраться как типизировать эти моки или как их правильнее писать
        const useAppSelector: any = reduxHooks.useAppSelector;
        return useAppSelector.mockImplementation((selector: any) => {
            if (selector === timeslotSelectors.selectTimeslots) {
                return mockarray;

            } else if (selector === timeslotSelectors.selectTimeslotsMap) {
                return mockMap;
            }
            return undefined;
        });
    }

    it('should perform actions after setCurrentTime call', async () => {
        mockSelectors();
        mockDateTime({
            hoursStr: '00',
            timeWithSec: '00:20:00',
            hours: 0,
            minutes: 20
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));

        await act(async () => {
            result.current.setCurrentTime();
        });

        expect(dispatchMock).toHaveBeenCalled();
        expect(switchTimeMock).toHaveBeenCalled();
    })


    it('should update currentTimeText state to 00:00 on useEffect call', async () => {
        mockSelectors();
        mockDateTime({
            hoursStr: '00',
            timeWithSec: '00:06:00',
            hours: 0,
            minutes: 6
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));

        expect(result.current.currentTimeText).toEqual('00:00');
    })

    it('should update currentTimeText state to 00:15 on useEffect call', async () => {
        mockSelectors();
        mockDateTime({
            hoursStr: '00',
            timeWithSec: '00:16:00',
            hours: 0,
            minutes: 16
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));

        expect(result.current.currentTimeText).toEqual('00:15');
    })

    it('should update currentTimeText state to 00:15 on useEffect call', async () => {
        mockSelectors();
        mockDateTime({
            hoursStr: '00',
            timeWithSec: '00:15:00',
            hours: 0,
            minutes: 15
        });

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));

        expect(result.current.currentTimeText).toEqual('00:15');
    })

    it('should perform action switchTimeMock on useEffect call', async () => {
        mockSelectors();
        mockDateTime({});

        const { result } = renderHook(() => useCurrentTime(switchTimeMock));
        expect(switchTimeMock).toHaveBeenCalled();
        expect(result.current.currentTimeText).toBe('');
    })
});