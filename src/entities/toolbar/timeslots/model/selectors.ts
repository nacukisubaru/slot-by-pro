import { createSelector } from '@reduxjs/toolkit'
import { TimeslotState } from './types';

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.timeslotsReducer
);

export const selectTimeslotsMap = createSelector(
    selectBase,
    (state: TimeslotState) => state.timeslotsMap
);

export const selectTimeslots = createSelector(
    selectBase,
    (state: TimeslotState) => state.timeslots
);

export const selectLastTimeUse = createSelector(
    selectBase,
    (state: TimeslotState) => state.lastTimeUsed
);

export const selectTimeslotsLoader = createSelector(
    selectBase,
    (state: TimeslotState) => state.loading
);

export const selectOpenedTimeslots = createSelector(
    selectBase,
    (state: TimeslotState) => state.openedTimeslots
);

export const selectSelectedTimeslot = createSelector(
    selectBase,
    (state: TimeslotState) => state.selectedTimeslot
);

export const selectErrorTimeslots = createSelector(
    selectBase,
    (state: TimeslotState) => state.error
);