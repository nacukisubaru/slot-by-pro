
import Select, { StylesConfig } from 'react-select';
import { FULL_SLOT } from 'shared/consts';
import { selectStyles } from '../selectValue';

export const SelectTag = () => {

    const options = [
        { value: 'chocolate', label: 'chocolate' },
        { value: 'strawberry', label: 'strawberry' },
    ];


    const colourStyles = {
        ...selectStyles,
        multiValue: (styles, { data }) => {
            const style = {
                ...styles,
                backgroundColor: '#FFFF',
                borderRadius: '24px'
            };

            //TO DO передавать пропсами массив в котором ключ имя а значение цвет
            //по ключу через data.value находить цвет и использовать
            if (data.value === "chocolate") {
                style.border = `2px solid ${FULL_SLOT}`;
            }
            return style;
        },
    };

    return (
        <Select
            defaultValue={[{ value: 'chocolate', label: 'chocolate' }]}
            isMulti
            name="colors"
            options={options}
            className="basic-multi-select"
            classNamePrefix="select"
            styles={colourStyles}
        />
    );
}