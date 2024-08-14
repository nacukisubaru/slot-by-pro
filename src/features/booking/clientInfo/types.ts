import { UseFormReturn } from 'react-hook-form';

export type FormContextType = {
    formMethods: UseFormReturn<FormValues>;
};

export type FormValues = {
    phone: string;
    name: string;
    notes: string;
};