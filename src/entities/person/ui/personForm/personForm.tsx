import { Input, InputText } from 'shared/ui/Inputs/Input';
import { LabelText } from 'shared/ui/label';
import { Typography } from 'shared/ui/typography';
import { Container } from './styles';
import { useHookFormMask } from 'use-mask-input';
import {
	useForm,
	Controller,
	SubmitHandler,
	FieldValues,
} from 'react-hook-form';
import { unmaskPhone } from 'shared/lib/string';
import { Textarea } from 'shared/ui/Inputs/textarea';
import { TagsOptions } from 'entities/tags';
import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	selectPerson,
	selectPersonListLoader,
	selectPersonsError,
	selectPersonSuccessPost,
} from 'entities/person/model/selector';
import { Flex } from 'shared/ui/flex';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { updatePerson } from 'entities/person/model/personThunk';
import { useModal } from 'shared/lib/modal';
import { MultiValue } from 'react-select';
import { Option } from 'shared/types';
import { resetError } from 'entities/person';
import { ActionButtonWithFeedback } from 'shared/ui/buttons/actionButtonWithFeedback';
import { CustomError } from 'shared/api';

export const PersonForm = () => {
	const {
		register,
		control,
		setValue,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const registerWithMask = useHookFormMask(register);
	const phoneMask = useRef('+7 (999) 999-99-99');
	const person = useAppSelector(selectPerson);
	const dispatch = useAppDispatch();
	const { closeModal } = useModal();
	const [selectedTags, setSelectedTags] = useState<string[] | []>(
		person?.tags || [],
	);
	const error = useAppSelector(selectPersonsError);
	const loader = useAppSelector(selectPersonListLoader);
	const isSuccessPost = useAppSelector(selectPersonSuccessPost);

	const closeForm = () => {
		dispatch(resetError());
		closeModal();
	};

	const onSubmit: SubmitHandler<FieldValues> = async data => {
		if (person) {
			const result = await dispatch(
				updatePerson({
					id: person.id,
					body: {
						phone: data.phone,
						name: data.name,
						notes: data.notes,
						tags: selectedTags,
					},
				}),
			);
			
			const errorObj = result?.payload as CustomError;
			if (!errorObj.status) {
				closeModal();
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
		<form onSubmit={handleSubmit(onSubmit)}>
			<Container>
				<LabelText>Телефон</LabelText>
				<InputText
					{...registerWithMask('phone', [phoneMask.current], {
						validate: value => {
							if (unmaskPhone(value).length !== 12) {
								return 'Некорректный номер телефона';
							}
						},
						required: 'Телефон обязателен',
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
						isLoading={loader}
						error={error}
						isSuccess={isSuccessPost}
					>
						Сохранить
					</ActionButtonWithFeedback>
					<ButtonText color={'danger'} onClick={closeForm}>
						Отменить
					</ButtonText>
				</Flex>
			</div>
		</form>
	);
};
