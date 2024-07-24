import { FC } from 'react';
import Select, { Options, components } from 'react-select';
import { selectStyles } from './styles';

interface Option {
    value: string;
    label: string;
}

interface SelectValueProps {
    name?: string,
    options?: Options<Option>,
    defaultValue?: Option,
    changeValue?: boolean,
    customMenu?: any,
    customValue?: any,
    customInput?: any,
    customControl?: any
}

export const SelectValue: FC<SelectValueProps> = ({ options, defaultValue, customMenu, customValue, customControl, customInput }) => {

    return (
        <Select
            styles={selectStyles}
            defaultValue={defaultValue}
            options={options}
            components={{
                Menu: customMenu ? customMenu : components.Menu,
                ValueContainer: customValue ? customValue : components.ValueContainer,
                Input: customInput ? customInput : components.Input,
                Control: customControl ? customControl : components.Control,
            }}
            
        />
    );
}