import { SingleValue } from "react-select";

export interface Option {
    value: string;
    label: string;
}

export type TNewValue = SingleValue<Option>;