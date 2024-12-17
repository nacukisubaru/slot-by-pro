import { StylesConfig } from 'react-select';
import {
	selectStyles,
	selectStylesControl,
	selectStylesOption,
} from '../selectValue';
import { Option } from 'shared/types';
import { DISABLED_INPUT_COLOR } from 'shared/consts';

const isOption = (value: unknown): value is Option => {
	return (
		typeof value === 'object' &&
		value !== null &&
		'value' in value &&
		typeof (value as Option).value === 'string'
	);
};

export const getColourStyles = (
	isDisable: boolean = false,
	tagColor?: string,
): StylesConfig => {
	return {
		...selectStyles,
		multiValue: (styles, { data }: { data: any }) => {
			const style = {
				...styles,
				backgroundColor: '#FFFF',
				borderRadius: '24px',
			};
			if (isOption(data)) {
				if (tagColor) {
					style.border = `2px solid ${tagColor}`;
				} else {
					style.border = `2px solid ${(data as Option & { color: string }).color}`;
				}
			}
			return style;
		},
		option: (provided: any, state: any) => ({
			...provided,
			...selectStylesOption(state),
			border: `2px solid ${state.data.color}`,
		}),
		menuPortal: base => ({ ...base, zIndex: 1050 }),
		menu: base => ({
			...base,
			zIndex: 1050,
			display: 'flex',
			justifyContent: 'center',
			borderRadius: '24px',
			maxHeight: '220px'
		}),
		control: (provided, state) => ({
			...provided,
			...selectStylesControl(state),
			background: isDisable ? DISABLED_INPUT_COLOR : '#FFFFFF',
			pointerEvents: isDisable ? 'none' : 'initial',
		}),
	};
};
