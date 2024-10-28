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
import { selectOrderDetail, useOrderState } from 'entities/orders';
import { useSlots } from '../../lib/hooks/useSlots';

const SlotsListEnchanced = withPreloader(BookingSlotsList);
export const BookingSlots = () => {
	const isLoading = useAppSelector(selectBookingSlotsLoader);
	const error = useAppSelector(selectBookingSlotsError);

	const slots = useSlots();

	const orderDetail = useAppSelector(selectOrderDetail);
	const { isVisitProgress } = useOrderState(orderDetail);

	const [labelText, setLabelText] = useState('Доступные слоты');

	const changeSlotsLabelTextHandler = (text: string) => {
		setLabelText(text);
	};

	useEffect(() => {
		if (isLoading) {
			setLabelText('Доступные слоты');
		}
	}, [isLoading]);

	if (isVisitProgress) {
		return null;
	}

	return (
		<Container>
			<LabelText>{labelText}</LabelText>
			<SlotsListEnchanced
				changeSlotsLabelText={changeSlotsLabelTextHandler}
				isLoading={isLoading}
				error={error}
				{...slots}
			/>
		</Container>
	);
};
