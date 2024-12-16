import React, { FC, useCallback, useEffect, useState } from 'react';
import Select, { InputProps, Options, components } from 'react-select';
import { selectStyles } from '../selectValue/styles';
import { PlusButton } from 'shared/ui/buttons/iconButtons/plusButton';
import { MinusButton } from 'shared/ui/buttons/iconButtons/minusButton';
import { TNewValue } from 'shared/types';
import { useDebounceCallback } from 'shared/lib/debounce';
import { BookingTime } from 'entities/toolbar/timeslots';
import { minutesToTime } from 'shared/lib/time';

interface Option {
	value: string;
	label: string;
}

interface SelectValueProps {
	options?: Options<Option>;
	defaultValue?: Option | null;
	onChangeOption?: (newValue: TNewValue) => void;
	interval: number;
	activeBookingTime: BookingTime | null;
}

export const SelectTimeIncrement: FC<SelectValueProps> = React.memo(({
	options = [],
	defaultValue,
	onChangeOption,
	interval,
	activeBookingTime,
}) => {
	const [selectedOption, setSelectedOption] = useState<Option | null>(
		defaultValue || null,
	);
	const [isOpen, setOpen] = useState(false);
	const debounceChangeOption = useDebounceCallback(
		(option: Option | null) => {
			onChangeOption?.(option);
		},
		500,
	);

	const selectOption = useCallback(
		(option: Option | null) => {
			if (onChangeOption) {
				setSelectedOption(option);
				debounceChangeOption(option);
			}
		},
		[setSelectedOption, onChangeOption, debounceChangeOption],
	);

	const timeToMinutes = (time: string) => {
		const [hours, minutes] = time.split(':').map(Number);
		return hours * 60 + minutes;
	};

	const values = options.map(option => timeToMinutes(option.value));
	const min = Math.min(...values);
	const max = Math.max(...values);

	const updateSelection = useCallback(
		(newValue: number) => {
			const newOption = options.find(
				option => timeToMinutes(option.value) === newValue,
			);
			selectOption(newOption || null);
			setOpen(false);
		},
		[options, selectOption],
	);

	const handleIncrement = useCallback(() => {
		if (!selectedOption) return;

		const currentValue = timeToMinutes(selectedOption.value);
		const nextValue = Math.min(currentValue + interval, max);
		updateSelection(nextValue);
	}, [selectedOption, max, updateSelection, interval]);

	const handleDecrement = useCallback(() => {
		if (!selectedOption) return;

		const currentValue = timeToMinutes(selectedOption.value);
		const prevValue = Math.max(currentValue - interval, min);
		updateSelection(prevValue);
	}, [selectedOption, min, updateSelection, interval]);

	const openMenu = useCallback(() => {
		setOpen(true);
	}, []);

	const closeMenu = useCallback(() => {
		setOpen(false);
	}, []);

	const CustomControl = (props: any) => {
		const { children } = props;

		return (
			<components.Control {...props} innerProps={{ ...props.innerProps }}>
				<MinusButton onClick={handleDecrement} />
				<div
					onClick={openMenu}
					style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }}
				>
					{children}
				</div>
				<PlusButton onClick={handleIncrement} />
			</components.Control>
		);
	};

	const CustomInput: any = (props: InputProps) => {
		const onInputChange = (newValue: string) => {
			let value = newValue.replace(/[^0-9]/g, '');
			if (value.startsWith('00')) {
				value = value.replace('00', '0');
			}

			if (value.length > 2 && !value.includes(':')) {
				value = value.slice(0, 2) + ':' + value.slice(2, 5);
			}


			if (value.indexOf(':') > 0 && value.indexOf(':') !== 2) {
				return;
			}


			if (value.length === 6) {
				return;
			}

			props.selectProps.onInputChange(value, {} as any)
		}

		return (
			<components.Input {...props} value={props.value} onChange={(e) => onInputChange(e.target.value)} />
		);
	};

	useEffect(() => {
		if (activeBookingTime) {
			const value: Option = { label: minutesToTime(activeBookingTime.duration), value: minutesToTime(activeBookingTime.duration) }
			setSelectedOption(value);
			if (onChangeOption) {
				onChangeOption(value);
			}
		}
		//eslint-disable-next-line
	}, [activeBookingTime]);

	useEffect(() => {
		if (defaultValue) {
			setSelectedOption(defaultValue);
			if (onChangeOption) {
				onChangeOption(defaultValue);
			}
		}
	}, [defaultValue, onChangeOption]);

	return (
		<Select
			styles={selectStyles}
			value={selectedOption}
			onChange={selectOption}
			options={options}
			components={{
				Control: CustomControl,
				DropdownIndicator: null,
				Input: CustomInput,
			}}
			onMenuClose={closeMenu}
			menuIsOpen={isOpen}
		/>
	);
}, (prevProps, nextProps) => {
	if (prevProps.defaultValue === nextProps.defaultValue && prevProps.interval === nextProps.interval && prevProps.activeBookingTime?.time === nextProps.activeBookingTime?.time) {
		return true;
	}

	return false;
});
