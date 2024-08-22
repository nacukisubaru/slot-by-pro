import { FC, ReactNode, useEffect, useState } from 'react';
import { CheckboxInput, Label, Wrapper } from './styles';
interface CheckboxProps {
	children: ReactNode;
	onChange?: () => void;
	isChecked?: boolean;
}

export const Checkbox: FC<CheckboxProps> = ({
	children,
	onChange,
	isChecked = false,
}) => {
	const [checked, setChecked] = useState(isChecked);

	const handleChange = () => {
		onChange?.();
		setChecked(!isChecked);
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
