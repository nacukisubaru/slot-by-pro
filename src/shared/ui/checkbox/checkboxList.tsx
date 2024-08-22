import { FC, useEffect, useState } from 'react';
import { Checkbox } from './checkbox';
import { CheckboxListProps, TCheckbox } from './types';

export const CheckboxList: FC<CheckboxListProps> = ({
	checkboxes,
	changeCheckbox,
	defaultValue,
}) => {
	const [currentCheckbox, setSelectedCheckbox] = useState<TCheckbox | null>(
		null,
	);

	const handleChangeCheckbox = (checkbox: TCheckbox) => () => {
		setSelectedCheckbox(checkbox);
		changeCheckbox(checkbox);
	};

	useEffect(() => {
		if (defaultValue) {
			setSelectedCheckbox(defaultValue);
		} else {
			setSelectedCheckbox(null);
		}
	}, [defaultValue]);

	return (
		<div>
			{checkboxes.map(checkbox => {
				return (
					<Checkbox
						onChange={handleChangeCheckbox(checkbox)}
						isChecked={currentCheckbox?.id === checkbox.id}
					>
						{checkbox.name}
					</Checkbox>
				);
			})}
		</div>
	);
};
