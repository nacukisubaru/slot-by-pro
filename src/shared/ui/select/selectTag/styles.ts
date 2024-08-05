import { StylesConfig } from 'react-select';
import { selectStyles, selectStylesControl, selectStylesOption } from '../selectValue';
import { Option } from 'shared/types';
import { DISABLED_INPUT_COLOR } from 'shared/consts';

const isOption = (value: unknown): value is Option => {
    return typeof value === 'object' && value !== null && 'value' in value && typeof (value as Option).value === 'string';
}

export const getColourStyles = (isDisable: boolean = false): StylesConfig => {
    return {
        ...selectStyles,
        multiValue: (styles, { data }) => {
            const style = {
                ...styles,
                backgroundColor: '#FFFF',
                borderRadius: '24px'
            };
            if (isOption(data)) {
                style.border = `2px solid ${data.value}`;
            }
            return style;
        },
        option: (provided: any, state: any) => ({
            ...provided,
            ...selectStylesOption(state),
            border: `2px solid ${state.value}`
        }),
        menuPortal: (base) => ({ ...base, zIndex: 1050 }),
        menu: (base) => ({ ...base, zIndex: 1050, display: 'flex', justifyContent: 'center', borderRadius: '24px' }),
        control: (provided, state) => ({
            ...provided,
            ...selectStylesControl(state),
            background: isDisable ? DISABLED_INPUT_COLOR : '#FFFFFF',
            pointerEvents: isDisable ? 'none' : 'initial'
        }),
    }
};
