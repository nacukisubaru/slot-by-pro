import { createSelector } from "@reduxjs/toolkit";
import { TagsState } from "./types";

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.tagsReducer
);

export const selectTagsForPerson = createSelector(
    selectBase,
    (state: TagsState) => state.tagsForPerson
);

export const selectTagsForOrder = createSelector(
    selectBase,
    (state: TagsState) => state.tagsForOrder
);