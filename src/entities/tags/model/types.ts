import { CustomError } from 'shared/api';

export interface Tag {
	id: number;
	name: string;
	slug: string;
	uid: string;
	dt_created: string;
	is_for_persons: boolean;
	is_for_orders: boolean;
	color: string;
	sort_order: number;
}

export interface TagsState {
	tagsForPerson: Tag[];
	tagsForOrder: Tag[];
	loading: boolean;
	error: CustomError | null;
}

export interface TagParams {
	is_for_persons?: boolean;
	is_for_orders?: boolean;
}
