import { useCalendarDatepicker } from 'shared/lib/selectCalendar';
import { DateValueContainer } from './styles';
import { Typography } from 'shared/ui/typography';

export const SelectDateValue = () => {
	const { dateString, toggleCalendarMenu, isDisabled } =
		useCalendarDatepicker();
	return (
		<DateValueContainer onClick={toggleCalendarMenu}>
			<Typography colorVariant={isDisabled ? 'neutral' : 'default'}>
				{dateString}
			</Typography>
		</DateValueContainer>
	);
};
