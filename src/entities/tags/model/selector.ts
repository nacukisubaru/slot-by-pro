import { createSelector } from '@reduxjs/toolkit';
import { Tag, TagsState } from './types';

const selectBase = createSelector(
	(state: RootState) => state,
	(state: RootState) => state.tagsReducer,
);

export const selectTagsForPerson = createSelector(
	selectBase,
	(state: TagsState) => state.tagsForPerson,
);

export const selectTagsForOrder = createSelector(
	selectBase,
	(state: TagsState) => state.tagsForOrder,
);

export const selectTagsForPersonMap = createSelector(
	selectTagsForPerson,
	(tags: Tag[]) => {
		const map = new Map<string, string>();
		tags.forEach(tag => {
			map.set(tag.name, tag.color);
		});
		return map;
	},
);

export const selectTagsForOrderMap = createSelector(
	selectTagsForOrder,
	(tags: Tag[]) => {
		const map = new Map<string, string>();
		tags.forEach(tag => {
			map.set(tag.name, tag.color);
		});
		return map;
	},
);

export const selectOrderTagsOptions = createSelector(
	selectBase,
	(state: TagsState) => {
		return state.tagsForOrder.map(tag => {
			return { label: tag.name, value: tag.color };
		});
	},
);
