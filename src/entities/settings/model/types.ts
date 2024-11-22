import { CustomError } from 'shared/api';

export interface Settings {
	default_person_id: number;
	restore_to_visit_countdown: number;
	background_image_url: string;
}

export interface SettingsState {
	settings: Settings | null;
	loading: boolean;
	error: CustomError | null;
}
