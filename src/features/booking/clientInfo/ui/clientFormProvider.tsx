import { FormProvider, useForm } from 'react-hook-form';
import { ReactNode } from 'react';
import { FormValues } from '../types';
import { FormContext } from '../lib/helpers/context';


export const ClientFormProvider = ({ children }: {children: ReactNode}) => {
    const formMethods = useForm<FormValues>({
        defaultValues: {
            phone: '',
            name: '',
            notes: ''
        }
    });

    return (
        <FormContext.Provider value={{ formMethods }}>
            <FormProvider {...formMethods}>
                {children}
            </FormProvider>
        </FormContext.Provider>
    );
};