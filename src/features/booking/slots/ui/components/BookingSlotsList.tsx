import { Flex } from 'shared/ui/flex';
import { useSlots } from '../../lib/hooks/useSlots';
import { BookingSlot } from './BookingSlot';
import { FC } from 'react';
import { WithPreloaderHOC } from 'shared/ui/spinner';

interface BookingSlotsListProps extends WithPreloaderHOC {
	changeSlotsLabelText: (text: string) => void;
}

export const BookingSlotsList: FC<BookingSlotsListProps> = ({
	changeSlotsLabelText
}) => {
	const { 
		currentActive, 
		bookingTimes, 
		disabledBookingTime, 
		activeSlot 
	} = useSlots();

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
