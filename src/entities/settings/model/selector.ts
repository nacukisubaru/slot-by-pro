import { createSelector } from '@reduxjs/toolkit';
import { SettingsState } from './types';

const selectSettingsBase = createSelector(
	(state: RootState) => state,
	(state: RootState) => state.settingsReducer,
);

export const selectSettingDefaultPerson = createSelector(
	selectSettingsBase,
	(state: SettingsState) => state.settings?.default_person_id,
);
