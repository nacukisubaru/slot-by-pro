
import Select, { StylesConfig } from 'react-select';
import { FULL_SLOT } from 'shared/consts';
import { selectStyles } from '../selectValue';
import { FC, useEffect, useState } from 'react';
import { Option } from 'shared/types';

interface SelectTagProps {
    options: Option[]
}

export const SelectTag: FC<SelectTagProps> = ({options}) => {
    const [selectedOption, setSelectedOption] = useState<Option[]>([]);
    
    const colourStyles: StylesConfig = {
        ...selectStyles,
        multiValue: (styles, { data }) => {
            const style = {
                ...styles,
                backgroundColor: '#FFFF',
                borderRadius: '24px'
            };
            
            style.border = `2px solid ${data.value}`;
            return style;
        },

        menuPortal: (base) => ({ ...base, zIndex: 1050 }),
        menu: (base) => ({ ...base, zIndex: 1050, display: 'flex', justifyContent: 'center',  borderRadius: '24px'}),
    };

    useEffect(() => {
        console.log({selectedOption})
    }, [selectedOption]);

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