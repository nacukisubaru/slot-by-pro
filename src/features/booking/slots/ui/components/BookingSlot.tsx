import { selectOrderForBooking } from 'entities/orders';
import { BookingTime } from 'entities/toolbar/timeslots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { FC, useRef } from 'react';
import { TEXT_COLOR } from 'shared/consts';
import { useAppSelector } from 'shared/lib/store';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

interface SlotProps {
	currentSlot: string;
	disabledSlot: string;
	bookingTime: BookingTime;
	activeSlot: (bookingTime: BookingTime) => void;
}

export const BookingSlot: FC<SlotProps> = ({
	currentSlot,
	disabledSlot,
	bookingTime,
	activeSlot,
}) => {

	const { activeBookingBtn } = useClientForm();
	const order = useAppSelector(selectOrderForBooking);

	const clickBySlotHandler = () => {
		if (order?.status !== "visit_started") {
			activeSlot(bookingTime);
			activeBookingBtn();
		}
	};

	return (
		<ButtonContained
			padding="8px 12px"
			background={currentSlot !== bookingTime.time && 'white'}
			color={
				bookingTime.time === disabledSlot
					? 'grey'
					: currentSlot !== bookingTime.time && TEXT_COLOR
			}
			onClick={clickBySlotHandler}
			hover={false}
		>
			{bookingTime.time}
		</ButtonContained>
	);
};
