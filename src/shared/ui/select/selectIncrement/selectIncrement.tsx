import { FC, useCallback, useEffect, useState } from 'react';
import Select, { Options, components } from 'react-select';
import { selectStyles } from '../selectValue/styles';
import { PlusButton } from 'shared/ui/buttons/iconButtons/plusButton';
import { MinusButton } from 'shared/ui/buttons/iconButtons/minusButton';
import { TNewValue } from 'shared/types';

interface Option {
    value: string;
    label: string;
}

interface SelectValueProps {
    options?: Options<Option>;
    defaultValue?: Option | null;
    onChangeOption?: (newValue: TNewValue) => void;
}

export const SelectIncrement: FC<SelectValueProps> = ({
    options = [],
    defaultValue,
    onChangeOption
}) => {
    const [selectedOption, setSelectedOption] = useState<Option | null>(defaultValue || null);
    const [isOpen, setOpen] = useState(false);

    const selectOption = useCallback((option: Option | null) => {
        if (onChangeOption) {
            setSelectedOption(option);
            onChangeOption(option);
        }
    }, [setSelectedOption, onChangeOption]);


    const values = options.map(option => parseInt(option.value, 10));
    const min = Math.min(...values);
    const max = Math.max(...values);

    const updateSelection = useCallback((newValue: number) => {
        const newOption = options.find(option => parseInt(option.value, 10) === newValue);
        selectOption(newOption || null);
        setOpen(false);
    }, [options, selectOption]);

    const handleIncrement = useCallback(() => {
        if (!selectedOption) return;

        const currentValue = parseInt(selectedOption.value, 10);
        const nextValue = Math.min(currentValue + 1, max);
        updateSelection(nextValue);
    }, [selectedOption, max, updateSelection]);

    const handleDecrement = useCallback(() => {
        if (!selectedOption) return;

        const currentValue = parseInt(selectedOption.value, 10);
        const prevValue = Math.max(currentValue - 1, min);
        updateSelection(prevValue);
    }, [selectedOption, min, updateSelection]);

    const openMenu = useCallback(() => {
        setOpen(true);
    }, []);

    const closeMenu = useCallback(() => {
        setOpen(false);
    }, []);

    const CustomControl = (props: any) => {
        const { children } = props;
        
        return (
            <components.Control {...props} innerProps={{ ...props.innerProps }}>
                    <MinusButton onClick={handleDecrement} />
                    <div 
                        onClick={openMenu} 
                        style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }} // Центрируем текст и делаем его кликабельным
                    >
                        {children}
                    </div>
                    <PlusButton onClick={handleIncrement} />
            </components.Control>
        );
    }

    useEffect(() => {
        if (defaultValue) {
            setSelectedOption(defaultValue);
            if (onChangeOption) {
                onChangeOption(defaultValue);
            }
        }
    }, [
        defaultValue, 
        onChangeOption
    ]);

    return (
        <Select
            styles={selectStyles}
            value={selectedOption}
            onChange={selectOption}
            options={options}
            components={{
                Control: CustomControl,
                DropdownIndicator: null
            }}
            onMenuClose={closeMenu}
            menuIsOpen={isOpen}
        />
    );
};