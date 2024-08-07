import { ChangeEvent, useEffect, useRef } from "react";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { Controller, ControllerRenderProps } from 'react-hook-form';
import { TagsOptions } from "entities/tags";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getPersons, resetSearch, selectFilter, usePerson } from "entities/person";
import { unmaskPhone } from "shared/lib/string";
import { useDebounceCallback } from "shared/lib/debounce";
import { selectPersons } from "entities/person/model/selector";
import { Input, InputText } from "shared/ui/Inputs/Input";
import { Textarea } from "shared/ui/Inputs/textarea";
import {
    selectOrderDetail, updateBookingPersonId, updateBookingPersonName,
    updateBookingPersonNotes, updateBookingPersonPhone,
    updateBookingPersonTags
} from "entities/orders";
import { MultiValue } from "react-select";
import { Option } from "shared/types";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";
import { PersonData } from "entities/person";
import { useClientForm } from "../lib/hooks/useClientForm";
import { FormValues } from "../types";
import { Typography } from "shared/ui/typography";


export const ClientInfo = () => {
    const { register, control, setValue, handleSubmit, formState: { errors } } = useClientForm().formMethods;

    const registerWithMask = useHookFormMask(register);
    const dispatch = useAppDispatch();
    const filter = useAppSelector(selectFilter);
    const { person, searchMode, setOpenPersonBook, setSearchMode, setPerson } = usePerson();
    const phoneMask = useRef('+7 (999) 999-99-99');
    const persons = useAppSelector(selectPersons);
    const orderDetail = useAppSelector(selectOrderDetail);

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
        setSearchMode("searchByPhone");
        dispatch(updateBookingPersonPhone({ phone: search }));
        if (search) {
            debouncedDispatch(search);
        }
    }

    const onSubmit = (data: FormValues) => {
        console.log(data);
    };

    useEffect(() => {
        if (searchMode === "searchByPhone") {
            if (persons.length &&
                filter.search && filter.search?.length > 5
            ) {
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
        });

        dispatch(resetSearch());
    }

    const changeName = (
        event: ChangeEvent<HTMLInputElement>,
        field: ControllerRenderProps<FormValues, "name">
    ) => {
        const name = event.target.value;
        field.onChange(event);
        dispatch(updateBookingPersonName({ name }));
    }

    const changeNotes = (
        event: ChangeEvent<HTMLTextAreaElement>,
        field: ControllerRenderProps<FormValues, "notes">
    ) => {
        const notes = event.target.value;
        field.onChange(event);
        dispatch(updateBookingPersonNotes({ notes }));
    }

    const selectTags = (values: MultiValue<Option>) => {
        const tags = values.map((val) => val.label);
        dispatch(updateBookingPersonTags({ tags }));
    }

    useEffect(() => {
        if (orderDetail) {
            const id = orderDetail.person.id;
            const name = orderDetail.person.name;
            const phone = orderDetail.person.phone;
            const notes = orderDetail.person.notes;
            const tags = orderDetail.person.tags;

            const personData: PersonData = {
                name,
                phone,
                notes,
                tags: []
            };

            if (name) {
                dispatch(updateBookingPersonName({ name }));
            }

            if (phone) {
                dispatch(updateBookingPersonPhone({ phone }));
            }

            if (notes) {
                dispatch(updateBookingPersonNotes({ notes }));
            }

            if (id) {
                dispatch(updateBookingPersonId({id}));
            }

            if (tags.length) {
                personData.tags = tags;
            }

            setPerson(personData);
        }
    }, [orderDetail]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Flex $justify="flex-end">
                {person?.name && !orderDetail && (
                    <CloseIconButton
                        onClick={resetClientData}
                        styles={{
                            iconHeight: '12px',
                            width: '25px', height: '25px'
                        }}
                    />
                )}
            </Flex>
            <Container>
                <LabelText>Телефон</LabelText>
                <Controller
                    name="phone"
                    control={control}
                    rules={{
                        validate: (value) => {
                            console.log(value)
                            if (!value) {
                                return true;
                            }
                            if (unmaskPhone(value).length !== 12) { 
                                return 'Некорректный номер телефона' 
                            }
                        }
                    }}
                    render={({ field }) => (
                        <>
                            <InputText
                                {...registerWithMask("phone", [phoneMask.current])}
                                value={field.value}
                                onChange={(event) => getPersonsByPhone(event, field)}
                                autoComplete="off"
                                disabled={!!person?.phone}
                            />
                            {errors.phone && <Typography colorVariant={"danger"} mode="small">{errors.phone.message}</Typography>}
                        </>
                    )}
                />
            </Container>
            <Container>
                <LabelText>Имя и фамилия</LabelText>
                <Controller
                    name="name"
                    control={control}
                    rules={{ required: 'Имя обязательно' }}
                    render={({ field }) => (
                        <>
                            <Input
                                {...field}
                                value={field.value}
                                disabled={!!person?.name}
                                onChange={(event) => changeName(event, field)}
                            />
                            {errors.name && <Typography colorVariant={"danger"} mode="small">{errors.name.message}</Typography>}
                        </>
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
                    readonly={person?.tags ? true : false}
                />
            </Container>
        </form>
    );
};
