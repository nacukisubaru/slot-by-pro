
import Select, { MultiValue, StylesConfig } from 'react-select';
import { selectStyles } from '../selectValue';
import { FC, useState } from 'react';
import { Option } from 'shared/types';

interface SelectTagProps {
    options: Option[]
}

export const SelectTag: FC<SelectTagProps> = ({options}) => {
    const [selectedOption, setSelectedOption] = useState<MultiValue<unknown>>([]);
    
    const isOption = (value: unknown): value is Option  => {
        return typeof value === 'object' && value !== null && 'value' in value && typeof (value as Option).value === 'string';
    }
    
    const colourStyles: StylesConfig = {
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

        menuPortal: (base) => ({ ...base, zIndex: 1050 }),
        menu: (base) => ({ ...base, zIndex: 1050, display: 'flex', justifyContent: 'center',  borderRadius: '24px'}),
    };

    return (
        <Select
            isMulti
            name="colors"
            options={options}
            value={selectedOption}
            onChange={setSelectedOption}
            className="basic-multi-select"
            classNamePrefix="select"
            styles={colourStyles}
            menuPortalTarget={document.body}
            menuPosition="fixed"
        />
    );
}