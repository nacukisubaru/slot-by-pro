import { FC, useState } from 'react';
import Select, { Options } from 'react-select';
import { selectStyles } from './styles';

// const options = [
//     { value: 'chocolate', label: 'Chocolate' },
//     { value: 'strawberry', label: 'Strawberry' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//     { value: 'vanilla', label: 'Vanilla' },
//   ];

interface Option {
    value: string;
    label: string;
}


interface SelectValueProps {
    options: Options<Option>;
    defaultValue: Option
}

export const SelectValue: FC<SelectValueProps> = ({options, defaultValue}) => {
    const [selectedOption, setSelectedOption] = useState(defaultValue);

    return (
        <Select
            styles={selectStyles}
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            options={options}
        />
    );
}