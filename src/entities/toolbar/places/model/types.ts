import { CustomError } from 'shared/api';
import { TNext } from 'shared/types';

export interface PlacesState {
	places: Place[];
	loading: boolean;
	error: CustomError | null;
}

export interface Place {
	id: number;
	uid: string;
	name: string;
	is_active: boolean;
}

export interface PlacesResponce {
	next: TNext;
	results: Place[];
}
