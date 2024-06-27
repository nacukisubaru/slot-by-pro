import { createSelector } from '@reduxjs/toolkit'
import { HallmapState } from './types';

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.hallmapReducer
);

export const selectHallmapTables = createSelector(
    selectBase,
    (state: HallmapState) => state.hallmapTables
);