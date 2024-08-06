import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonState, PersonResponse } from './types';
import { getPersons } from './personThunk';
import { getPageFromPayload } from 'shared/helpers';

const initialState: PersonState = {
    persons: [],
    filter: {
        page: 1,
        search: ''
    },
    loading: false,
    error: null,
};

const personSlice = createSlice({
    name: 'person',
    initialState,
    reducers: {
        resetSearch: (state) => {
            state.filter.search = '';
        },
        resetPersons: (state) => {
            state.persons = [];
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPersons.pending, (state, action) => {
                state.loading = true;
                state.error = null;
                state.filter = action.meta.arg;
            })
            .addCase(getPersons.fulfilled, (state, action: PayloadAction<PersonResponse>) => {
                const persons = action.payload.results;
                const page = getPageFromPayload(action as PayloadAction<{ next: string }>);
                // state.persons = state.persons.concat(persons);
                state.persons = persons;

                if (page) {
                    state.filter.page = page;
                } else {
                   delete state.filter.page;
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
export const { resetSearch, resetPersons } = personSlice.actions;