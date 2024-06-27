import { createSelector } from '@reduxjs/toolkit'

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.hallmapReducer
);

export const selectHallmapTables = createSelector(
    selectBase,
    (state: HallmapState) => state.hallmapTables
);