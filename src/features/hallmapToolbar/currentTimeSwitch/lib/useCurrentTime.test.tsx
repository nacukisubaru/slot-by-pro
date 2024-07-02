import { describe, it, expect, vi, beforeEach } from 'vitest';

import * as timeUtils from 'shared/lib/time';
import * as reduxHooks from 'shared/lib/store';
import * as timeslotSelectors from 'entities/toolbar/timeslots';
import { act, renderHook } from '@testing-library/react';
import { useCurrentTime } from './useCurrentTime';

import { configureStore } from '@reduxjs/toolkit';
import { mappingTimeslots } from 'entities/toolbar/timeslots/lib/helpers/mappingTimeslots';
import { Provider } from 'react-redux';

// Мокаем зависимости
vi.mock('shared/lib/store', () => ({
    useAppDispatch: vi.fn(),
    useAppSelector: vi.fn()
}));

vi.mock('shared/lib/time/useTime.ts', () => ({
    useTime: vi.fn()
}));

const initialState = {
    timeslots: [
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
    ],
    timeslotsMap: mappingTimeslots([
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
    ]),
    lastTimeUsed: new Date(),
    loading: false,
    error: null,
}

// Создаем моковую функцию редьюсера
const mockReducer = (state = initialState, action) => {
    // Обрабатываем действия или возвращаем неизмененное состояние
    switch (action.type) {
        // Обработка действий...
        default:
            return state;
    }
};

// Создаем моковое хранилище с начальным состоянием
const store = configureStore({ reducer: { timeslotsReducer: mockReducer } });

function getWrapper(store: Store<any, AnyAction>): React.FC {
    return ({ children }: { children?: React.ReactNode }) => <Provider store={store}>{children}</Provider>;
}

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

    const mockMap = mappingTimeslots(
        [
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
    );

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

        reduxHooks.useAppDispatch.mockReturnValue(dispatchMock);
        return timeUtils.useTime.mockReturnValue({
            formattedTime: formattedTimeMock,
            time: dateMock
        });
    }

    const mockSelectors = () => {
        return reduxHooks.useAppSelector.mockImplementation((selector) => {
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

        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useCurrentTime(switchTimeMock), { wrapper });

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

        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useCurrentTime(switchTimeMock), { wrapper });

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

        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useCurrentTime(switchTimeMock), { wrapper });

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

        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useCurrentTime(switchTimeMock), { wrapper });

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