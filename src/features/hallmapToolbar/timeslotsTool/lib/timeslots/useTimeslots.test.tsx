import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { configureStore, Store, UnknownAction } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { setTimeslotsMapState, setTimeslotsState, TimeslotMapItem, TimeslotsMap, timeslotsReducer } from 'entities/toolbar/timeslots';
import { useTimeslots } from './useTimeslots';
import { guestsReducer } from 'entities/toolbar/guests/model/guestsSlice';

const timeslotsMock = [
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

const mockMap: TimeslotsMap[] = [
    [
        "12",
        [
            {
                "dt_start": "2024-06-14T12:00:00Z",
                "dt_end": "2024-06-14T12:15:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "12:00",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 0,
                "minuteEndSlot": 15,
                "color": "#80ED76",
                base_duration: 0,
                min_duration: 0
            },
            {
                "dt_start": "2024-06-14T12:15:00Z",
                "dt_end": "2024-06-14T12:30:00Z",
                "max_capacity": 12,
                "max_excess": 2,
                "booked": 0,
                "vacancies": 12,
                "is_overbooked": false,
                "time": "12:15",
                "is_open": false,
                "selected": false,
                "minuteBeginSlot": 15,
                "minuteEndSlot": 30,
                "color": "#80ED76",
                base_duration: 0,
                min_duration: 0
            },
        ]
    ]
];

const store = configureStore({ reducer: { timeslotsReducer, guestsReducer } });

function getWrapper(store: Store<any, UnknownAction>): React.FC {
    return ({ children }: { children?: React.ReactNode }) => <Provider store={store}>{children}</Provider>;
}

describe('useCurrentTime', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    const changeDayMock = vi.fn();

    it('should open/close slots after call', async () => {
        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useTimeslots(vi.fn()), { wrapper });

        await store.dispatch(setTimeslotsState(timeslotsMock));
        await store.dispatch(setTimeslotsMapState(mockMap));

        await act(async () => result.current.openSlotsList(mockMap[0]));

        expect(result.current.timeslots).toEqual(
            [
                [
                    "12",
                    [
                        {
                            "dt_start": "2024-06-14T12:00:00Z",
                            "dt_end": "2024-06-14T12:15:00Z",
                            "max_capacity": 12,
                            "max_excess": 2,
                            "booked": 0,
                            "vacancies": 12,
                            "is_overbooked": false,
                            "time": "12:00",
                            "is_open": true,
                            "selected": false,
                            "minuteBeginSlot": 0,
                            "minuteEndSlot": 15,
                            "color": "#80ED76",
                            base_duration: 0,
                            min_duration: 0
                        },
                        {
                            "dt_start": "2024-06-14T12:15:00Z",
                            "dt_end": "2024-06-14T12:30:00Z",
                            "max_capacity": 12,
                            "max_excess": 2,
                            "booked": 0,
                            "vacancies": 12,
                            "is_overbooked": false,
                            "time": "12:15",
                            "is_open": true,
                            "selected": false,
                            "minuteBeginSlot": 15,
                            "minuteEndSlot": 30,
                            "color": "#80ED76",
                            base_duration: 0,
                            min_duration: 0
                        },
                    ]
                ]
            ]
        );

        await act(async () => result.current.closeSlotsList('12'));

        expect(result.current.timeslots).toEqual([
            [
                "12",
                [
                    {
                        "dt_start": "2024-06-14T12:00:00Z",
                        "dt_end": "2024-06-14T12:15:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "12:00",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 0,
                        "minuteEndSlot": 15,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                    {
                        "dt_start": "2024-06-14T12:15:00Z",
                        "dt_end": "2024-06-14T12:30:00Z",
                        "max_capacity": 12,
                        "max_excess": 2,
                        "booked": 0,
                        "vacancies": 12,
                        "is_overbooked": false,
                        "time": "12:15",
                        "is_open": false,
                        "selected": false,
                        "minuteBeginSlot": 15,
                        "minuteEndSlot": 30,
                        "color": "#80ED76",
                        base_duration: 0,
                        min_duration: 0
                    },
                ]
            ]
        ]);
    })

    it('should select slot after call', async () => {
        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useTimeslots(vi.fn()), { wrapper });
        await store.dispatch(setTimeslotsState(timeslotsMock));
        await store.dispatch(setTimeslotsMapState(mockMap));

        await act(async () => result.current.selectSlot({
            "dt_start": "2024-06-14T12:00:00Z",
            "dt_end": "2024-06-14T12:15:00Z",
            "max_capacity": 12,
            "max_excess": 2,
            "booked": 0,
            "vacancies": 12,
            "is_overbooked": false,
            "time": "12:00",
            "is_open": true,
            "selected": false,
            "minuteBeginSlot": 0,
            "minuteEndSlot": 15,
            "color": "#80ED76",
            base_duration: 0,
            min_duration: 0
        }));

        const slots = result.current.timeslots[0];
        const slot: TimeslotMapItem = slots[1][0];

        expect(slot.selected).toBe(true);
    })

    it('should unselect slot after call', async () => {
        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useTimeslots(vi.fn()), { wrapper });
        await store.dispatch(setTimeslotsState(timeslotsMock));
        await store.dispatch(setTimeslotsMapState(mockMap));

        await act(async () => result.current.selectSlot({
            "dt_start": "2024-06-14T12:00:00Z",
            "dt_end": "2024-06-14T12:15:00Z",
            "max_capacity": 12,
            "max_excess": 2,
            "booked": 0,
            "vacancies": 12,
            "is_overbooked": false,
            "time": "12:00",
            "is_open": true,
            "selected": true,
            "minuteBeginSlot": 0,
            "minuteEndSlot": 15,
            "color": "#80ED76",
            base_duration: 0,
            min_duration: 0
        }));

        const slots = result.current.timeslots[0];
        const slot: TimeslotMapItem = slots[1][0];

        expect(slot.selected).toBe(false);
    })

    it('should disable select slot after call if slot dosent open', async () => {
        const wrapper = getWrapper(store);
        const { result } = renderHook(() => useTimeslots(vi.fn()), { wrapper });
        await store.dispatch(setTimeslotsState(timeslotsMock));
        await store.dispatch(setTimeslotsMapState(mockMap));

        await act(async () => result.current.selectSlot({
            "dt_start": "2024-06-14T12:00:00Z",
            "dt_end": "2024-06-14T12:15:00Z",
            "max_capacity": 12,
            "max_excess": 2,
            "booked": 0,
            "vacancies": 12,
            "is_overbooked": false,
            "time": "12:00",
            "is_open": false,
            "selected": true,
            "minuteBeginSlot": 0,
            "minuteEndSlot": 15,
            "color": "#80ED76",
            base_duration: 0,
            min_duration: 0
        }));

        const slots = result.current.timeslots[0];
        const slot: TimeslotMapItem = slots[1][0];

        expect(slot.selected).toBe(false);
    })

    it('should call on useEffect', async () => {
        const wrapper = getWrapper(store);
        renderHook(() => useTimeslots(changeDayMock), { wrapper });
        expect(changeDayMock).toHaveBeenCalled();
    })
});