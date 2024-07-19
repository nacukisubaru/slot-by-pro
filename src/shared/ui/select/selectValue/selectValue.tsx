import { useState } from 'react';
import Select from 'react-select';
import { MAIN_COLOR, SECONDARY_BG_COLOR, TEXT_COLOR } from 'shared/consts';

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
    const customStyles = { 
        control: (provided: any) => ({ ...provided, border: 'none', borderRadius: '24px', background: '#FFFFFF' }), 
        dropdownIndicator: (provided: any) => ({ ...provided, color: MAIN_COLOR }), 
        option: (provided: any, state: any) => ({ ...provided, backgroundColor: state.isSelected ? SECONDARY_BG_COLOR : 'white', color: TEXT_COLOR, borderRadius: '24px'}),
        menu: (provided: any, state: any) => ({...provided,  borderRadius: '24px', display: 'flex', justifyContent: 'center', height: '15vh'}),
        menuList: (provided: any, state: any) => ({...provided,  borderRadius: '24px', textAlign: 'center', width: '50%'})
    };

    return (
        <Select
            styles={customStyles}
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            options={options}
            menuIsOpen={true}
        />
    );
}