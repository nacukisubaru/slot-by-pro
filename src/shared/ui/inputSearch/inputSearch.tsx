import React, { FC, useState } from "react";
import { Close, Input, InputWrapper } from "./styles";
import { CloseIconButton } from "../buttons/iconButtons/closeButton";

interface InputSearchProps {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputSearch: FC<InputSearchProps> = ({ onChange }) => {
    const [inputValue, setInputValue] = useState('');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
        onChange(event);
    };

    const handleClear = () => {
        setInputValue('');
        onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
    };

    return (
        <InputWrapper>
            <Input
                role="input-search"
                value={inputValue}
                onChange={handleChange}
                autoComplete="off"
            />
            {inputValue && (
                <Close>
                    <CloseIconButton onClick={handleClear} />
                </Close>
            )}
        </InputWrapper>
    );
};
