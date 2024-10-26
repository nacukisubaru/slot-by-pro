import { LabelText } from 'shared/ui/label';
import { Container } from './styles';
import { Controller } from 'react-hook-form';
import { TagsOptions } from 'entities/tags';
import { unmaskPhone } from 'shared/lib/string';
import { Input, InputText } from 'shared/ui/Inputs/Input';
import { Textarea } from 'shared/ui/Inputs/textarea';
import {
	OrderPersonInfoCard,
	OrderPersonInfoContent,
	selectOrderForBooking,
} from 'entities/orders';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { Typography } from 'shared/ui/typography';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { useBookingClientForm } from '../lib/hooks/useBookingClientForm';
import { useModal } from 'shared/lib/modal';
import { Person, resetPersonDetail, setSelectedPerson } from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useClientForm } from '../lib/hooks/useClientForm';
import { selectSettingDefaultPerson } from 'entities/settings';

export const BookingClientForm = () => {
	const {
		registerWithMask,
		resetClientData,
		getPersonsByPhone,
		changeName,
		changeNotes,
		selectTags,
		phoneMask,
		person,
		errors,
		control,
	} = useBookingClientForm();

	const { openModal } = useModal();
	const { activeBookingBtn } = useClientForm();
	const order = useAppSelector(selectOrderForBooking);
	const defaultPersonId = useAppSelector(selectSettingDefaultPerson);

	const reset = () => {
		if (order?.status !== 'visit_started') {
			resetClientData();
			resetPersonDetail();
			activeBookingBtn();
		}
	};

	const dispatch = useAppDispatch();
	const openPersonModal = async () => {
		await dispatch(setSelectedPerson(person as Person));
		openModal();
	};

	return (
		<OrderPersonInfoCard
			title={!person ? 'Новый гость' : 'Контактная информация'}
			buttons={[
				<PenIconButton
					onClick={openPersonModal}
					hide={!person || person.id === defaultPersonId}
				/>,
				<CloseIconButton
					onClick={reset}
					styles={{
						iconHeight: '15px',
						width: '25px',
						height: '25px',
					}}
					hide={!person}
				/>,
			]}
		>
			{person ? (
				<OrderPersonInfoContent person={person} />
			) : (
				<form>
					<Container>
						<LabelText>Телефон</LabelText>
						<InputText
							{...registerWithMask('phone', [phoneMask.current], {
								validate: value => {
									if (!value || person) {
										return true;
									}
									if (unmaskPhone(value).length !== 12) {
										return 'Некорректный номер телефона';
									}
								},
							})}
							onChange={getPersonsByPhone}
							autoComplete="off"
							$textIndent="15px"
						/>
						{errors.phone && (
							<Typography colorVariant={'danger'} mode="small">
								{errors.phone.message}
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
									<Input
										name={field.name}
										value={field.value}
										onChange={event =>
											changeName(event, field)
										}
									/>
									{errors.name && (
										<Typography
											colorVariant={'danger'}
											mode="small"
										>
											{errors.name.message}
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
							render={({ field }) => (
								<Textarea
									name={field.name}
									onChange={event =>
										changeNotes(event, field)
									}
								/>
							)}
						/>
					</Container>
					<Container>
						<LabelText>Теги</LabelText>
						<TagsOptions isForOrder={false} onSelect={selectTags} />
					</Container>
				</form>
			)}
		</OrderPersonInfoCard>
	);
};
