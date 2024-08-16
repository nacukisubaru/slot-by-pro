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
    interval: number;
}

export const SelectTimeIncrement: FC<SelectValueProps> = ({
    options = [],
    defaultValue,
    onChangeOption,
    interval
}) => {
    const [selectedOption, setSelectedOption] = useState<Option | null>(defaultValue || null);
    const [isOpen, setOpen] = useState(false);

    const selectOption = useCallback((option: Option | null) => {
        if (onChangeOption) {
            setSelectedOption(option);
            onChangeOption(option);
        }
    }, [setSelectedOption, onChangeOption]);

    const timeToMinutes = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }

    const values = options.map(option => timeToMinutes(option.value));
    const min = Math.min(...values);
    const max = Math.max(...values);

    const updateSelection = useCallback((newValue: number) => {
        const newOption = options.find(option => timeToMinutes(option.value) === newValue);
        selectOption(newOption || null);
        setOpen(false);
    }, [options,  selectOption]);

    const handleIncrement = useCallback(() => {
        if (!selectedOption) return;

        const currentValue = timeToMinutes(selectedOption.value);
        const nextValue = Math.min(currentValue + interval, max);
        updateSelection(nextValue);
    }, [selectedOption, max, updateSelection, interval]);

    const handleDecrement = useCallback(() => {
        if (!selectedOption) return;

        const currentValue = timeToMinutes(selectedOption.value);
        const prevValue = Math.max(currentValue - interval, min);
        updateSelection(prevValue);
    }, [selectedOption, min, updateSelection, interval]);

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
                    style={{ flex: 1, textAlign: 'center', cursor: 'pointer' }}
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
