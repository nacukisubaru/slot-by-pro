import { LabelText } from 'shared/ui/label';
import { Container } from './styles';
import { Controller } from 'react-hook-form';
import { TagsOptions } from 'entities/tags';
import { unmaskPhone } from 'shared/lib/string';
import { Input, InputText } from 'shared/ui/Inputs/Input';
import { Textarea } from 'shared/ui/Inputs/textarea';
import { OrderPersonInfoCard, OrderPersonInfoContent } from 'entities/orders';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { Typography } from 'shared/ui/typography';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { useBookingClientForm } from '../lib/hooks/useBookingClientForm';
import { useModal } from 'shared/lib/modal';
import { resetPersonDetail } from 'entities/person';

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

	const reset = () => {
		resetClientData();
		resetPersonDetail();
	};

	return (
		<OrderPersonInfoCard
			buttons={[
				<PenIconButton onClick={openModal} hide={!person} />,
				<CloseIconButton
					onClick={reset}
					styles={{
						iconHeight: '12px',
						width: '25px',
						height: '25px',
					}}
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
