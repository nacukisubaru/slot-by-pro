import { Flex } from 'shared/ui/flex';
import { useSlots } from '../../lib/hooks/useSlots';
import { BookingSlot } from './BookingSlot';
import { FC } from 'react';
import { WithPreloaderHOC } from 'shared/ui/spinner';
import { format, isAfter } from 'date-fns';
import { Typography } from 'shared/ui/typography';
import { useAppSelector } from 'shared/lib/store';
import {
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
} from 'entities/orders';

interface BookingSlotsListProps extends WithPreloaderHOC {
	changeSlotsLabelText: (text: string) => void;
}

export const BookingSlotsList: FC<BookingSlotsListProps> = ({
	changeSlotsLabelText,
}) => {
	const { currentActive, bookingTimes, disabledBookingTime, activeSlot } =
		useSlots();

	const bookingData = useAppSelector(selectOrderBookingData);

	const orderDetail = useAppSelector(selectOrderDetail);
	const { isWaitingList } = useOrderState(orderDetail);

	const datePassed = bookingData?.dt_start
		? isAfter(new Date().toISOString(), bookingData.dt_start)
		: false;

	const formatedTime = bookingData?.dt_start
		? format(bookingData.dt_start, 'yyyy-MM-dd HH:mm')
		: null;

	if (isWaitingList && datePassed && formatedTime) {
		return (
			<Typography colorVariant="danger">
				Выберите актуальные дату и время, так как {formatedTime} уже
				прошло
			</Typography>
		);
	}

	return (
		<Flex $gap="5px" $wrap="wrap">
			{bookingTimes.map(bookingTime => {
				return (
					<BookingSlot
						key={bookingTime.time}
						currentSlot={currentActive}
						disabledSlot={disabledBookingTime}
						bookingTime={bookingTime}
						activeSlot={activeSlot}
						changeSlotsLabelText={changeSlotsLabelText}
					/>
				);
			})}
		</Flex>
	);
};
