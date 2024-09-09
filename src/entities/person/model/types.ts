export interface Person {
	id: number;
	tags: string[];
	uid?: string;
	dt_created?: string;
	name: string;
	phone: string;
	email: string;
	notes: string;
	visits: number;
	cancelled: number;
	dt_last_visit: string;
}

export interface UpdatePersonParams {
	id: number;
	body: PersonData;
}

export interface PersonData {
	id?: number;
	name: string;
	phone: string;
	notes: string;
	tags: string[];
}

export interface PersonState {
	persons: Person[];
	selectedPerson: Person | null;
	selectedPersonId: number;
	isLoadingPerson: boolean;
	loading: boolean;
	error: unknown | null;
	errorPerson: unknown | null;
}

export interface PersonParams {
	dt_created__gte?: string;
	dt_created__lte?: string;
	dt_visit__gte?: string;
	dt_visit__lte?: string;
	page?: number;
	search?: string;
}

export interface PersonResponse {
	count: number;
	next: string | null;
	previous: string | null;
	results: Person[];
}
