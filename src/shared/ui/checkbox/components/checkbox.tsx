import { FC, useEffect, useState } from 'react';
import { CheckboxInput, Label, Wrapper } from '../styles';
import { CheckboxProps } from '../types';

export const Checkbox: FC<CheckboxProps> = ({
	children,
	onChange,
	isChecked = false,
}) => {
	const [checked, setChecked] = useState(isChecked);

	const handleChange = () => {
		onChange?.(!checked);
		setChecked(!checked);
	};

	useEffect(() => {
		setChecked(isChecked);
	}, [isChecked]);

	return (
		<Wrapper>
			<CheckboxInput
				type="checkbox"
				id="checkbox"
				onChange={handleChange}
				checked={checked}
			/>
			<Label htmlFor="checkbox">{children}</Label>
		</Wrapper>
	);
};
