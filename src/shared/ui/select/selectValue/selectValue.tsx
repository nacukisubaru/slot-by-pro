import { useState } from 'react';
import Select from 'react-select';
import { MAIN_COLOR, SECONDARY_BG_COLOR, TEXT_COLOR } from 'shared/consts';
import { selectStyles } from './styles';

const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
    { value: 'vanilla', label: 'Vanilla' },
  ];

export const SelectValue = () => {
    const [selectedOption, setSelectedOption] = useState(null);

    return (
        <Select
            styles={selectStyles}
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            options={options}
        />
    );
}