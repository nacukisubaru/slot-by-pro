import { Input, InputText } from 'shared/ui/Inputs/Input';
import { LabelText } from 'shared/ui/label';
import { Typography } from 'shared/ui/typography';
import { Container } from './styles';
import { useHookFormMask } from 'use-mask-input';
import { useForm, Controller } from 'react-hook-form';
import { unmaskPhone } from 'shared/lib/string';
import { Textarea } from 'shared/ui/Inputs/textarea';
import { TagsOptions } from 'entities/tags';
import { FC, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { selectPerson } from 'entities/person/model/selector';
import { Flex } from 'shared/ui/flex';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { updatePerson } from 'entities/person/model/personThunk';
import { useModal } from 'shared/lib/modal';
import { MultiValue } from 'react-select';
import { Option } from 'shared/types';
import {
	Person,
	PersonFields,
	resetError,
	updatePersonBookItem,
} from 'entities/person';
import { isRejectedWithValue, PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import {
	getOrder,
	selectOrderDetail,
	updateOrderGroupItem,
	updatePersonDataInWaitingOrderItem,
} from 'entities/orders';
import { useLocation } from 'react-router-dom';
import { usePaginationFilter } from 'shared/lib/pagination';
import { TUpdateOrderType } from 'entities/person/lib/types';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained);

interface PersonFormProps {
	updatePersonBook?: boolean;
	updateOrder?: TUpdateOrderType;
}

export const PersonForm: FC<PersonFormProps> = ({
	updatePersonBook,
	updateOrder,
}) => {
	const {
		register,
		control,
		setValue,
		formState: { errors },
		getValues,
		trigger,
	} = useForm();
	const registerWithMask = useHookFormMask(register);
	const phoneMask = useRef('+7 (999) 999-99-99');
	const person = useAppSelector(selectPerson);
	const orderDetail = useAppSelector(selectOrderDetail);
	const dispatch = useAppDispatch();
	const { closeModal } = useModal();
	const [selectedTags, setSelectedTags] = useState<string[] | []>(
		person?.tags || [],
	);
	const { pathname } = useLocation();
	const closeForm = () => {
		dispatch(resetError());
		closeModal();
	};

	const paginationFilter = usePaginationFilter();

	const updatePersonBookState = (person: Person, fields: PersonFields) => {
		if (updatePersonBook) {
			dispatch(
				updatePersonBookItem({
					id: person.id,
					updates: fields,
				}),
			);

			if (paginationFilter && paginationFilter?.filters?.search) {
				paginationFilter.fetchDataWithDispatch(
					paginationFilter.filters,
				);
			}
		}
	};

	const updatePersonDataInOrder = (fields: PersonFields) => {
		if (updateOrder && orderDetail?.id) {
			if (updateOrder === 'waitingOrders') {
				dispatch(
					updatePersonDataInWaitingOrderItem({
						id: orderDetail?.id,
						updates: fields,
					}),
				);
			} else if (updateOrder === 'groupOrders') {
				const personFields = { ...orderDetail.person, ...fields };
				dispatch(
					updateOrderGroupItem({
						id: orderDetail?.id,
						updates: {
							dt_start: orderDetail.dt_start,
							person: personFields,
						},
					}),
				);
			}
		}
	};

	const submit = async (): Promise<PayloadAction<unknown> | void> => {
		if (person) {
			const isValid = await trigger(['phone', 'name']);
			if (isValid) {
				const fields: PersonFields = {
					phone: getValues('phone'),
					name: getValues('name'),
					notes: getValues('notes'),
					tags: selectedTags,
				};

				const result = await dispatch(
					updatePerson({
						id: person.id,
						body: fields,
					}),
				);

				if (!isRejectedWithValue(result)) {
					if (orderDetail && pathname !== '/contact-book') {
						dispatch(
							getOrder({
								id: orderDetail.id,
							}),
						);
					}

					updatePersonBookState(person, fields);
					updatePersonDataInOrder(fields);
				}

				return result;
			}
		}
	};

	const selectTags = (values: MultiValue<Option>) => {
		const tags = values.map(val => val.label);
		setSelectedTags(tags);
	};

	useEffect(() => {
		if (person) {
			const phone = person.phone || '';
			const name = person.name || '';
			const notes = person.notes || '';

			setValue('phone', phone);
			setValue('name', name);
			setValue('notes', notes);
		}
	}, [person, setValue]);

	return (
		<>
			<Container>
				<LabelText>Телефон</LabelText>
				<InputText
					{...registerWithMask('phone', [phoneMask.current], {
						validate: value => {
							if (!value) {
								return true;
							}
							if (unmaskPhone(value).length !== 12) {
								return 'Некорректный номер телефона';
							}
						},
					})}
					autoComplete="off"
					$textIndent="15px"
				/>
				{errors.phone && (
					<Typography colorVariant={'danger'} mode="small">
						{errors.phone.message as string}
					</Typography>
				)}
			</Container>
			<Container>
				<LabelText>Имя и фамилия</LabelText>
				<Controller
					name="name"
					control={control}
					rules={{ required: 'Имя обязательно' }}
					render={({ field }) => (
						<>
							<Input {...field} />
							{errors.name && (
								<Typography
									colorVariant={'danger'}
									mode="small"
								>
									{errors.name.message as string}
								</Typography>
							)}
						</>
					)}
				/>
			</Container>
			<Container>
				<LabelText>Комментарий к карточке гостя</LabelText>
				<Controller
					name="notes"
					control={control}
					render={({ field }) => <Textarea {...field} />}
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

			<div>
				<Flex $justify="center" $direction="column" $gap="10px">
					<ActionButtonWithFeedback
						onClick={submit}
						onSuccess={closeModal}
						successToastLabel="Изменения карточки гостя сохранены"
					>
						Сохранить
					</ActionButtonWithFeedback>
					<ButtonText color={'danger'} onClick={closeForm}>
						Отменить
					</ButtonText>
				</Flex>
			</div>
		</>
	);
};
