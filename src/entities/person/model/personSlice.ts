import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PersonState, PersonResponse } from './types';
import { getPersons } from './personThunk';

const initialState: PersonState = {
    persons: [],
    page: '',
    loading: false,
    error: null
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
            .addCase(getPersons.fulfilled, (state, action: PayloadAction<PersonResponse>) => {
                state.persons = action.payload.results;
                const urlNext = action.payload.next;
                if (urlNext) {
                    const url = new URL(urlNext);
                    const page = url.searchParams.get('page');
                    if (page) { 
                        state.page = page;
                    }
                }
                state.loading = false;
            })
            .addCase(getPersons.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const personReducer = personSlice.reducer;
