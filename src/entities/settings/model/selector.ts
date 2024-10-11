import { createSelector } from "@reduxjs/toolkit";

const selectPersonBase = createSelector(
	(state: RootState) => state,
	(state: RootState) => state.personReducer,
);

export const selectSettings = createSelector(
	selectPersonBase,
	(state) => state.settings,
);

export const selectSettingDefaultPerson = createSelector(
	selectPersonBase,
	(state) =>  {
		return 0;
	}
);