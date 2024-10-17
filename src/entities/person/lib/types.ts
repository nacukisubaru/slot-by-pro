import { Dispatch, SetStateAction } from 'react';
import { PersonData } from '../model/types';

export interface PersonContextType {
	person: PersonData | null;
	isOpenPersonBook: boolean;
	searchMode: TSearchMode;
	setPerson: (person: PersonData | null) => void;
	setOpenPersonBook: Dispatch<SetStateAction<boolean>>;
	setSearchMode: Dispatch<SetStateAction<TSearchMode>>;
}

export type TSearchMode = 'searchByPhone' | 'searchByName';

export type Filter = {
	tags?: string[];
};

export type TUpdateOrderType = 'waitingOrders' | 'groupOrders';
