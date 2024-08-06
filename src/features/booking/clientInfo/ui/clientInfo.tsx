import { ChangeEvent, useEffect, useRef } from "react";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { useForm, Controller, ControllerRenderProps } from 'react-hook-form';
import { TagsOptions } from "entities/tags";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getPersons, selectFilter, usePerson } from "entities/person";
import { unmaskPhone } from "shared/lib/string";
import { useDebounceCallback } from "shared/lib/debounce";
import { selectPersons } from "entities/person/model/selector";
import { Input, InputText } from "shared/ui/Inputs/Input";
import { Textarea } from "shared/ui/Inputs/textarea";
import { updateBookingPersonName, updateBookingPersonNotes, updateBookingPersonPhone, updateBookingPersonTags } from "entities/orders";
import { MultiValue } from "react-select";
import { Option } from "shared/types";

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
    const { person, searchMode, setOpenPersonBook, setSearchMode } = usePerson();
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
        dispatch(updateBookingPersonPhone({phone: search}));

        if (lengthSearchStr > 5) {
            debouncedDispatch(search);
            setOpenPersonBook(true);
        } else if (lengthSearchStr < 5) {
            setOpenPersonBook(false);
            setSearchMode("searchByName");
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
        if (filter.search && unmaskPhone(phoneMask.current).length === filter.search.length && !persons.length) {
            setOpenPersonBook(false);
            setSearchMode("searchByName");
        }
    }, [persons, filter, setOpenPersonBook, setSearchMode]);

    const changeName = (
        event: ChangeEvent<HTMLInputElement>,
        field: ControllerRenderProps<FormValues, "name">
    ) => {
        const name = event.target.value;
        field.onChange(event);
        dispatch(updateBookingPersonName({name}));
    }

    const changeNotes = (
        event: ChangeEvent<HTMLTextAreaElement>,
        field: ControllerRenderProps<FormValues, "notes">
    ) => {
        const notes = event.target.value;
        field.onChange(event);
        dispatch(updateBookingPersonNotes({notes}));
    }

    const selectTags = (values: MultiValue<Option>) => {
        const tags = values.map((val) => val.label);
        dispatch(updateBookingPersonTags({tags}));
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Container>
                <LabelText>Телефон</LabelText>
                <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                        <InputText
                            {...registerWithMask("phone", [phoneMask.current], { required: true })}
                            value={field.value}
                            onChange={(event) => getPersonsByPhone(event, field)}
                            autoComplete="off"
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
                            value={field.value}
                            disabled={!!person?.name}
                            onChange={(event) => changeName(event, field)}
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
                            {...field}
                            disabled={!!person?.notes}
                            onChange={(event) => changeNotes(event, field)}
                        />
                    )}
                />
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions 
                    isForOrder={false} 
                    tagsOptions={person?.tags}
                    onSelect={selectTags}
                />
            </Container>
        </form>
    );
};