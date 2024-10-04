import { LabelText } from 'shared/ui/label';
import { Container } from '../styles';
import { BookingSlotsList } from './BookingSlotsList';
import { withPreloader } from 'shared/ui/spinner';
import { useAppSelector } from 'shared/lib/store';
import {
	selectBookingSlotsError,
	selectBookingSlotsLoader,
} from 'entities/toolbar/timeslots';
import { useEffect, useState } from 'react';

const SlotsListEnchanced = withPreloader(BookingSlotsList);
export const BookingSlots = () => {
	const isLoading = useAppSelector(selectBookingSlotsLoader);
	const error = useAppSelector(selectBookingSlotsError);

	const [labelText, setLabelText] = useState('Доступные слоты');

	const changeSlotsLabelTextHandler = (text: string) => {
		setLabelText(text);
	};

	useEffect(() => {
		if (isLoading) {
			setLabelText('Доступные слоты');
		}
	}, [isLoading]);

	return (
		<Container>
			<LabelText>{labelText}</LabelText>
			<SlotsListEnchanced
				changeSlotsLabelText={changeSlotsLabelTextHandler}
				isLoading={isLoading}
				error={error}
			/>
		</Container>
	);
};
