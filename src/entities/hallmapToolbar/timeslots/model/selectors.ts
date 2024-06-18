import { createSelector } from '@reduxjs/toolkit'

import { RootState } from '@reduxjs/toolkit/query/react'

const selectBase = createSelector(
    (state: RootState) => state,
    (state) => state.bookDescription
)

export const selectTimeslotsMap = createSelector(
    selectBase,
    (state: TimeslotState) => state.timeslotsReducer
)