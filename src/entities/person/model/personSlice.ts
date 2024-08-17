import { createSlice } from '@reduxjs/toolkit';
import { PersonState } from './types';
import { getPersons } from './personThunk';

const initialState: PersonState = {
    persons: [],
    loading: false,
    error: null,
};

const personSlice = createSlice({
    name: 'person',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPersons.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPersons.fulfilled, (state, action) => {
                const persons = action.payload.results;
                const page = action.meta.arg.page;
                if (page && page > 1) {
                    state.persons = state.persons.concat(persons);     
                } else {
                    state.persons = persons;
                }

                state.loading = false;
            })
            .addCase(getPersons.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
});

export const personReducer = personSlice.reducer;