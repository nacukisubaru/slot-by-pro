import { CustomError } from 'shared/api';

export interface PersonFields {
	name: string;
	phone: string;
	notes: string;
	tags: string[];
}

export interface PersonData extends PersonFields {
	id?: number;
}

export interface Person extends PersonData {
	id: number;
	uid?: string;
	dt_created?: string;
	email: string;
	visits: number;
	cancelled: number;
	dt_last_visit: string;
	[key: string]: any;
}

export interface UpdatePersonParams {
	id: number;
	body: PersonData;
}

export interface PersonState {
	persons: Person[];
	personBookList: Person[];
	selectedPerson: Person | null;
	selectedPersonId: number;
	defaultPerson: Person | null;
	isLoadingPerson: boolean;
	loading: boolean;
	error: CustomError | null;
	errorPerson: CustomError | null;
}

export interface PersonParams {
	dt_created__gte?: string;
	dt_created__lte?: string;
	dt_visit__gte?: string;
	dt_visit__lte?: string;
	page?: number;
	search?: string;
	saveToPersonBookList?: boolean;
}

export interface PersonResponse {
	count: number;
	next: string | null;
	previous: string | null;
	results: Person[];
}
