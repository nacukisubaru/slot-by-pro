import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getTagsList } from './tagsThunk';
import { TagsState, Tag } from './types';

const initialState: TagsState = {
    tags: [],
    loading: false,
    error: null
};

const tagsSlice = createSlice({
    name: 'tags',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(getTagsList.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getTagsList.fulfilled, (state, action: PayloadAction<Tag[]>) => {
            state.tags = action.payload;
            state.loading = false;
        })
        .addCase(getTagsList.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? null;
        });
    }
});

export const { actions, reducer } = tagsSlice;
export const tagsReducer = reducer;