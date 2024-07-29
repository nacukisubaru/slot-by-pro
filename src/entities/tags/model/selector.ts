import { createSelector } from "@reduxjs/toolkit";
import { TagsState } from "./types";

const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.tagsReducer
);

export const selectTags = createSelector(
    selectBase,
    (state: TagsState) => state.tags
);