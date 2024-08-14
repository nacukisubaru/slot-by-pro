
import Select, { MultiValue, components } from 'react-select';
import { FC, useEffect, useState } from 'react';
import { Option } from 'shared/types';
import { getColourStyles } from './styles';

interface SelectTagProps {
    options: Option[],
    value?: Option[],
    readonly?: boolean,
    onSelect?: (value: MultiValue<unknown>) => void
}

//TODO поменять типы на нормальные
const MultiValueRemove: FC<any> = (props) => {
    return <components.MultiValueRemove {...props} />;
};

const Menu: FC<any> = (props) => {
    return <components.Menu {...props} />;
};

export const SelectTag: FC<SelectTagProps> = ({ 
    options, 
    value = [], 
    readonly = false,
    onSelect
}) => {
    const [selectedOption, setSelectedOption] = useState<MultiValue<unknown>>([]);

    useEffect(() => {
        if (value) {
            setSelectedOption(value);
        }
    }, [value]);

    const selectOption = (value: MultiValue<unknown>) => {
        setSelectedOption(value);
        onSelect && onSelect(value);
    }

    return (
        <Select
            isMulti
            name="colors"
            options={options}
            value={selectedOption}
            onChange={selectOption}
            className="basic-multi-select"
            classNamePrefix="select"
            styles={{...getColourStyles(readonly)}}
            menuPortalTarget={document.body}
            menuPosition="fixed"
            components={{
                MultiValueRemove: readonly ? () => null : MultiValueRemove,
                Menu: readonly ? () => null : Menu
            }}
            isClearable={!readonly}
        />
    );
}