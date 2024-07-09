import { createSelector } from '@reduxjs/toolkit'
import { GuestsState } from './types';

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.guestsReducer
);

export const selectGuestsTab = createSelector(
    selectBase,
    (state: GuestsState) => state.selectedTab
);