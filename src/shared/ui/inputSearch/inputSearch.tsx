import { FC } from "react";
import { Input, InputWrapper } from "./styles";

interface InputSearch {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputSearch: FC<InputSearch> = ({onChange}) => {
    return (
        <InputWrapper>
            <Input role="input-search" onChange={onChange}/>
        </InputWrapper>
    );
}