import { FC, useEffect, useState } from 'react';
import Select, { Options, components } from 'react-select';
import { selectStyles } from './styles';
import { Option, TNewValue } from 'shared/types';

interface SelectValueProps {
    name?: string,
    options?: Options<Option>,
    defaultValue?: Option | null,
    changeValue?: boolean,
    onChange?: (newValue: TNewValue) => void,
    customMenu?: any,
    customValue?: any,
    customInput?: any,
    customControl?: any
}

export const SelectValue: FC<SelectValueProps> = ({ 
    onChange, 
    options, 
    defaultValue, 
    customMenu, 
    customValue, customControl, customInput 
}) => {
    const [selectedOption, setSelectedOption] = useState(defaultValue);

    const changeHandler = (newValue: TNewValue) => {
        if (newValue) {
            setSelectedOption(newValue);
            if (onChange) {
                onChange(newValue);
            }
        }
    }

    useEffect(() => {
        if (defaultValue) {
            setSelectedOption(defaultValue);
            if (onChange) {
                onChange(defaultValue);
            }
        }
    }, [
        defaultValue, 
        onChange
    ]);

    return (
        <Select
            styles={selectStyles}
            defaultValue={defaultValue}
            options={options}
            value={selectedOption}
            onChange={changeHandler}
            components={{
                Menu: customMenu ? customMenu : components.Menu,
                ValueContainer: customValue ? customValue : components.ValueContainer,
                Input: customInput ? customInput : components.Input,
                Control: customControl ? customControl : components.Control,
            }}
            
        />
    );
}