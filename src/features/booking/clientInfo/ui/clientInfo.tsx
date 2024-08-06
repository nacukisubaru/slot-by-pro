import { ChangeEvent, useEffect, useRef } from "react";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { useForm, Controller, ControllerRenderProps } from 'react-hook-form';
import { TagsOptions } from "entities/tags";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getPersons, resetPersons, selectFilter, usePerson } from "entities/person";
import { unmaskPhone } from "shared/lib/string";
import { useDebounceCallback } from "shared/lib/debounce";
import { selectPersons } from "entities/person/model/selector";
import { Input, InputText } from "shared/ui/Inputs/Input";
import { Textarea } from "shared/ui/Inputs/textarea";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";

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
    const { person, searchMode, setOpenPersonBook, setSearchMode, setPerson } = usePerson();
    const phoneMask = useRef('+7 (999) 999-99-99');
    const persons = useAppSelector(selectPersons);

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
        setSearchMode("searchByPhone");
        if (lengthSearchStr > 5) {
            debouncedDispatch(search);
        } else if (lengthSearchStr <= 5) {
            dispatch(resetPersons());
        }
    }

    const onSubmit = (data: FormValues) => {
        console.log(data);
    };

    useEffect(() => {
        if (searchMode === "searchByName") {
            setValue('phone', '');
        }
    }, [searchMode, setValue]);

    useEffect(() => {
        if (searchMode === "searchByPhone") {
            if (persons.length) {
                setOpenPersonBook(true);
            } else {
                setOpenPersonBook(false);
            }
        }
    }, [persons, filter, searchMode]);

    const resetClientData = () => {
        setPerson({
            name: '',
            notes: '',
            phone: '',
            tags: []
        })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Flex $justify="flex-end">
                <CloseIconButton 
                    onClick={resetClientData} 
                    styles={{
                        iconHeight: '12px',
                        width: '25px', height: '25px'
                    }}
                />
            </Flex>
            <Container>
                <LabelText>Телефон</LabelText>
                <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                        <InputText
                            {...registerWithMask("phone", [phoneMask.current], { required: true })}
                            value={field.value}
                            onChange={(e) => getPersonsByPhone(e, field)}
                            autoComplete="off"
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