
import Select, { MultiValue } from 'react-select';
import { FC, useState } from 'react';
import { Option } from 'shared/types';
import { colourStyles } from './styles';

interface SelectTagProps {
    options: Option[]
}

export const SelectTag: FC<SelectTagProps> = ({options}) => {
    const [selectedOption, setSelectedOption] = useState<MultiValue<unknown>>([]);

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