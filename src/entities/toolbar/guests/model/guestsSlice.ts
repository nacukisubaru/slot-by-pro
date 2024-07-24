import { createSlice, PayloadAction, } from "@reduxjs/toolkit";
import { GuestsState, TGuestsTab } from "./types";

const initialState: GuestsState = {
    selectedTab: 'Опаздывают',
};

export const guestsSlice = createSlice({
    name: 'guests',
    initialState,
    reducers: {
        setSelectedGuestsTab: (state, action:PayloadAction<{selectedTab: TGuestsTab}>) => {
            state.selectedTab = action.payload.selectedTab;
        }
    },
});

export const guestsReducer = guestsSlice.reducer;
export const {setSelectedGuestsTab} = guestsSlice.actions;