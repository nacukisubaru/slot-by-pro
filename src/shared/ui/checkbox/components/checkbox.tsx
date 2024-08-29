import { FC, useEffect, useState } from 'react';
import { CheckboxInput, Wrapper } from '../styles';
import { CheckboxProps } from '../types';
import { Typography } from 'shared/ui/typography';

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
			<Typography pointer={true} onClick={handleChange}>
				{children}
			</Typography>
		</Wrapper>
	);
};
