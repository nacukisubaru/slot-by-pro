import { ChangeEvent, useEffect, useState } from "react";
import { Input, Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { useForm, Controller, ControllerRenderProps } from 'react-hook-form';
import { TagsOptions } from "entities/tags";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getPersons, selectFilter, usePerson } from "entities/person";
import { unmaskPhone } from "shared/lib/string";
import { useCard } from "shared/lib/basicCard";
import { useDebounceCallback } from "shared/lib/debounce";

type FormValues = {
    phone: string;
    name: string;
    notes: string;
};

export const ClientInfo = () => {
    const { register, control, setValue, handleSubmit } = useForm<FormValues>({
        defaultValues: {
            phone: '',
            name: '',
            notes: ''
        }
    });

    const registerWithMask = useHookFormMask(register);
    const dispatch = useAppDispatch();
    const filter = useAppSelector(selectFilter)
    const { person } = usePerson();
    const { showCard } = useCard();
    
    useEffect(() => {
        setValue('phone', person?.phone || '');
        setValue('name', person?.name || '');
        setValue('notes', person?.notes || '');
    }, [person, setValue]);

    const debouncedDispatch = useDebounceCallback(
        (search: string) => {
            dispatch(getPersons({ ...filter, search }));
        },
        500
    );

    const getPersonsByPhone = (
        event: ChangeEvent<HTMLInputElement>, 
        field: ControllerRenderProps<FormValues, "phone">
    ) => {
        field.onChange(event);
        const phone = event.target.value;
        const search = unmaskPhone(phone);
        const lengthSearchStr = search.length;
        if (lengthSearchStr > 5 || !lengthSearchStr) {
            debouncedDispatch(search);
            showCard();
        }
    }

    const onSubmit = (data: FormValues) => {
        console.log(data);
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
                            onChange={(e) => getPersonsByPhone(e, field)}
                            disabled={!!person?.phone}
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
                            disabled={!!person?.name}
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
                            disabled={!!person?.notes}
                        />
                    )}
                />
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions isForOrder={false} tagsOptions={person?.tags} />
            </Container>
        </form>
    );
};