import { CustomError } from 'shared/api';

export interface Settings {
	default_person_id: number;
	restore_to_visit_countdown: number;
}

export interface SettingsState {
	settings: Settings | null;
	loading: boolean;
	error: CustomError | null;
}
