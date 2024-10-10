import { FC, useCallback, useEffect, useState } from 'react';
import Select, { Options, components } from 'react-select';
import { selectStyles } from './styles';
import { Option, TNewValue } from 'shared/types';
import arrow from 'shared/assets/icons/arrow.svg';
import arrowTop from 'shared/assets/icons/arrowTop.svg';
import { ArrowContainer } from './styles';
import { Img } from 'shared/ui/imgStyledComponent';
interface SelectValueProps {
	name?: string;
	options?: Options<Option>;
	defaultValue?: Option | null;
	changeValue?: boolean;
	onChange?: (newValue: TNewValue) => void;
	customMenu?: any;
	customValue?: any;
	customInput?: any;
	customControl?: any;
	prohibitOpening?: boolean;
}

export const SelectValue: FC<SelectValueProps> = ({
	onChange,
	options,
	defaultValue,
	customMenu,
	customValue,
	customControl,
	customInput,
	prohibitOpening = false,
}) => {
	const [selectedOption, setSelectedOption] = useState(defaultValue);
	const [menuIsOpen, setMenuOpen] = useState(false);

	const openMenu = () => {
		if (prohibitOpening) {
			return;
		}

		setMenuOpen(true);
	};

	const closeMenu = () => {
		setMenuOpen(false);
	};

	const changeHandler = useCallback(
		(newValue: TNewValue) => {
			if (newValue) {
				setSelectedOption(newValue);
				if (onChange) {
					onChange(newValue);
				}
			}
		},
		[onChange],
	);

	useEffect(() => {
		if (defaultValue) {
			setSelectedOption(defaultValue);
		}
	}, [defaultValue]);

	return (
		<Select
			styles={selectStyles}
			defaultValue={defaultValue}
			options={options}
			value={selectedOption}
			onChange={changeHandler}
			components={{
				Menu: customMenu ? customMenu : components.Menu,
				ValueContainer: customValue
					? customValue
					: components.ValueContainer,
				Input: customInput ? customInput : components.Input,
				Control: customControl ? customControl : components.Control,
				DropdownIndicator: () => (
					<ArrowContainer>
						<Img
							src={menuIsOpen ? arrowTop : arrow}
							$size={'verySmall'}
						/>
					</ArrowContainer>
				),
			}}
			onMenuOpen={openMenu}
			onMenuClose={closeMenu}
			menuIsOpen={menuIsOpen}
			isDisabled={prohibitOpening}
		/>
	);
};
