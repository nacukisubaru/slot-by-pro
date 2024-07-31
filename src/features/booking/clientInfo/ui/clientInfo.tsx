import React, { useEffect } from "react";
import { Input, Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { useForm, Controller } from 'react-hook-form';
import { TagsOptions } from "entities/tags";
import { useAppDispatch } from "shared/lib/store";
import { getPersons, usePerson } from "entities/person";
import { unmaskPhone } from "shared/lib/string";

type FormValues = {
    phone: string;
    name: string;
    notes: string;
};

export const ClientInfo = () => {
    const { register, control, watch, setValue, handleSubmit } = useForm<FormValues>({
        defaultValues: {
            phone: '',
            name: '',
            notes: ''
        }
    });
    const registerWithMask = useHookFormMask(register);
    const phoneValue = watch('phone');
    const dispatch = useAppDispatch();
    const { person } = usePerson();

    // Initial setup of form values based on context data
    useEffect(() => {
        setValue('phone', person?.phone || '');
        setValue('name', person?.name || '');
        setValue('notes', person?.notes || '');
    }, [person, setValue]);

    // Fetch persons when phone value changes
    useEffect(() => {
        const search = unmaskPhone(phoneValue);
        if (search) {
            dispatch(getPersons({ search }));
        }
    }, [phoneValue, dispatch]);

    const onSubmit = (data: FormValues) => {
        console.log(data);
        // Handle form submission here
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Container>
                <LabelText>Телефон</LabelText>
                <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                        <Input 
                            {...registerWithMask("phone", ['+7 (999) 999-99-99'], { required: true })}
                            value={field.value}
                            onChange={(e) => field.onChange(e)}
                        />
                    )}
                />
            </Container>
            <Container>
                <LabelText>Имя и фамилия</LabelText>
                <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                        <Input 
                            {...field}
                        />
                    )}
                />
            </Container>
            <Container>
                <LabelText>Комментарий к карточке гостя</LabelText>
                <Controller
                    name="notes"
                    control={control}
                    render={({ field }) => (
                        <Textarea 
                            defaultValue={'dsfsd'}
                            {...field}
                        />
                    )}
                />
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions isForOrder={false} />
            </Container>
            <button type="submit">Сохранить</button>
        </form>
    );
};
