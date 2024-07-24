import { FC, useState } from 'react';
import Select, { Options, components } from 'react-select';
import { selectStyles } from '../selectValue';


interface Option {
    value: string;
    label: string;
}

interface SelectValueProps {
    options?: Options<Option>,
    defaultValue?: Option,
    customMenu?: any,
    customValue?: any,
    customInput?: any,
    customControl?: any
}

export const SelectDate: FC<SelectValueProps> = ({ options, defaultValue, customMenu, customValue, customControl, customInput }) => {
    const [isOpen, setOpen] = useState(true);

    const toggle = () => {
        setOpen(!isOpen);
    }

    return (
        <Select
            className='date-select-input'
            styles={selectStyles}
            defaultValue={defaultValue}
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