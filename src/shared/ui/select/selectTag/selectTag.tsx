
import Select, { StylesConfig } from 'react-select';
import { FULL_SLOT } from 'shared/consts';
import { selectStyles } from '../selectValue';
import { FC, useEffect, useState } from 'react';
import { Tag } from 'entities/tags';
import { Option } from 'shared/types';

interface SelectTagProps {
    options: Option[]
}

export const SelectTag: FC<SelectTagProps> = ({options}) => {
   
    // const options = [
    //     { value: 'День рождения', label: 'День рождения' },
    //     { value: 'Постное меню', label: 'Постное меню' },
    //     { value: 'День благодарения', label: 'День благодарения' },
    //     { value: 'Рождество', label: 'Рождество' }
    // ];



    const colourStyles: StylesConfig = {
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

        menuPortal: (base) => ({ ...base, zIndex: 1050 }),
        menu: (base) => ({ ...base, zIndex: 1050, display: 'flex', justifyContent: 'center',  borderRadius: '24px'}),
    };

    return (
        <Select
            defaultValue={[{ value: 'День рождения', label: 'День рождения' }]}
            isMulti
            name="colors"
            options={options}
            className="basic-multi-select"
            classNamePrefix="select"
            styles={colourStyles}
            menuPortalTarget={document.body}
            menuPosition="fixed"
        />
    );
}