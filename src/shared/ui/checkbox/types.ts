export type TCheckbox = { id: any; name: string };

export interface CheckboxListProps {
	checkboxes: TCheckbox[];
	changeCheckbox: (checkbox: TCheckbox) => void;
	defaultValue?: TCheckbox;
}
