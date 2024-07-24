import { FC, useState } from 'react';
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

export const SelectValue: FC<SelectValueProps> = ({ options, changeValue = true, name='select-value', defaultValue, customMenu, customValue, customControl, customInput }) => {
    const [selectedOption, setSelectedOption] = useState(defaultValue);
    const [isOpen, setOpen] = useState(!changeValue);

    const toggle = () => {
        if (changeValue) {
            setOpen(!isOpen);
        }
    }

    return (
        <Select
            className={name}
            styles={selectStyles}
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            options={options}
            components={{
                Menu: customMenu ? customMenu : components.Menu,
                ValueContainer: customValue ? customValue : components.ValueContainer,
                Input: customInput ? customInput : components.Input,
                Control: customControl ? customControl : components.Control
            }}
            onMenuOpen={toggle}
            onMenuClose={toggle}
            menuIsOpen={isOpen}
        />
    );
}