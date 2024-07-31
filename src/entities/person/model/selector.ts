import { createSelector } from '@reduxjs/toolkit';
import { PersonState } from './types';

const selectPersonBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.personReducer
);

export const selectPersons = createSelector(
    selectPersonBase,
    (state: PersonState) => state.persons
);

export const selectPersonListLoader = createSelector(
    selectPersonBase,
    (state: PersonState) => state.loading
);

export const selectPersonError = createSelector(
    selectPersonBase,
    (state: PersonState) => state.error
);

export const selectFilter = createSelector(
    selectPersonBase,
    (state: PersonState) => state.filter
);