import {
	FREE_SLOT,
	MAIN_COLOR,
	BOOKED_SLOT,
	FULL_SLOT,
} from 'shared/consts/styleValues';

export type TColorSlot =
	| typeof MAIN_COLOR
	| typeof FREE_SLOT
	| typeof BOOKED_SLOT
	| typeof FULL_SLOT;
export type TColorText = 'main' | 'danger' | 'basic' | 'default';
