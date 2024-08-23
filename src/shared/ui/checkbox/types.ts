import { ReactNode } from 'react';

export type TCheckbox = { id: any; name: string };

export interface CheckboxListProps {
	checkboxes: TCheckbox[];
	changeCheckbox?: (checkbox: TCheckbox | null) => void;
	changeCheckboxes?: (checkbox: TCheckbox[] | []) => void;
	defaultValue?: TCheckbox | TCheckbox[];
	multi?: boolean;
}

export interface CheckboxProps {
	children: ReactNode;
	onChange?: (isChecked: boolean) => void;
	isChecked?: boolean;
}
