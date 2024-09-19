import { ChangeEvent, useEffect, useRef } from 'react';
import { useHookFormMask } from 'use-mask-input';
import { ControllerRenderProps } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { usePerson } from 'entities/person';
import { unmaskPhone } from 'shared/lib/string';
import { useDebounceCallback } from 'shared/lib/debounce';
import {
	selectPerson,
	selectPersonBookList,
} from 'entities/person/model/selector';
import {
	resetBookingPerson,
	selectOrderDetail,
	updateBookingPersonId,
	updateBookingPersonName,
	updateBookingPersonNotes,
	updateBookingPersonPhone,
	updateBookingPersonTags,
} from 'entities/orders';
import { MultiValue } from 'react-select';
import { Option } from 'shared/types';
import { PersonData } from 'entities/person';

import { usePaginationFilter, PaginationHook } from 'shared/lib/pagination';
import { FormValues } from '../../types';
import { useClientForm } from './useClientForm';

export const useBookingClientForm = () => {
	const {
		register,
		control,
		setValue,
		reset,
		formState: { errors },
	} = useClientForm().formMethods;

	const registerWithMask = useHookFormMask(register);
	const dispatch = useAppDispatch();

	const { person, searchMode, setOpenPersonBook, setSearchMode, setPerson } =
		usePerson();

	const { fetchDataWithDispatch, filters } =
		usePaginationFilter() as PaginationHook;
	const phoneMask = useRef('+7 (999) 999-99-99');
	const persons = useAppSelector(selectPersonBookList);
	const orderDetail = useAppSelector(selectOrderDetail);
	const personDetail = useAppSelector(selectPerson);

	useEffect(() => {
		if (person) {
			const phone = person.phone || '';
			const name = person.name || '';
			const notes = person.notes || '';
			const personId = person.id;

			setValue('phone', phone);
			setValue('name', name);
			setValue('notes', notes);

			dispatch(updateBookingPersonName({ name }));
			dispatch(updateBookingPersonNotes({ notes }));
			dispatch(updateBookingPersonPhone({ phone }));

			if (personId) {
				dispatch(updateBookingPersonId({ id: personId }));
			}
		}
	}, [person, setValue, dispatch]);

	const debouncedDispatch = useDebounceCallback((search: string) => {
		fetchDataWithDispatch({ search, page: 1 });
	}, 500);

	const getPersonsByPhone = (event: ChangeEvent<HTMLInputElement>) => {
		const phone = event.target.value;
		const search = unmaskPhone(phone);
		setSearchMode('searchByPhone');
		dispatch(updateBookingPersonPhone({ phone: search }));
		if (search) {
			debouncedDispatch(search);
		}
	};

	useEffect(() => {
		if (searchMode === 'searchByPhone') {
			if (persons.length && filters.search?.length > 5) {
				setOpenPersonBook(true);
			} else {
				setOpenPersonBook(false);
			}
		}
	}, [persons, filters, searchMode, setOpenPersonBook]);

	const resetClientData = () => {
		reset();
		setPerson(null);
		dispatch(resetBookingPerson());
	};

	const changeName = (
		event: ChangeEvent<HTMLInputElement>,
		field: ControllerRenderProps<FormValues, 'name'>,
	) => {
		const name = event.target.value;
		field.onChange(event);
		dispatch(updateBookingPersonName({ name }));
	};

	const changeNotes = (
		event: ChangeEvent<HTMLTextAreaElement>,
		field: ControllerRenderProps<FormValues, 'notes'>,
	) => {
		const notes = event.target.value;
		field.onChange(event);
		dispatch(updateBookingPersonNotes({ notes }));
	};

	const selectTags = (values: MultiValue<Option>) => {
		const tags = values.map(val => val.label);
		dispatch(updateBookingPersonTags({ tags }));
	};

	useEffect(() => {
		if (orderDetail) {
			const personId = orderDetail.person.id;
			const name = orderDetail.person.name || ' ';
			const phone = orderDetail.person.phone || ' ';
			const notes = orderDetail.person.notes || ' ';
			const tags = orderDetail.person.tags;

			const personData: PersonData = {
				id: personId,
				name,
				phone,
				notes,
				tags,
			};

			setPerson(personData);
		}
	}, [orderDetail, dispatch, setPerson]);

	useEffect(() => {
		if (personDetail) {
			setPerson(personDetail);
		}
	}, [personDetail, setPerson]);

	return {
		control,
		phoneMask,
		errors,
		person,
		getPersonsByPhone,
		resetClientData,
		changeName,
		changeNotes,
		selectTags,
		registerWithMask,
		setPerson,
	};
};
