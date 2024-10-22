import { FC, useEffect } from 'react';
import { useDatePicker } from 'shared/lib/datepicker';
import { Container, DateContainer, Image, MaginLeft } from './styles';
import { CalendarDatePicker } from '../calendarDatePicker/calendarDatePicker/calendarDatePicker';
import { DatePickerRangeProps } from 'shared/types';
import { formatWithLocale } from 'shared/lib/datepicker/helpers/dateHelper';
import { Flex } from 'shared/ui/flex';
import calendarIcon from 'assets/icons/calendar-icon.svg';
import { Typography } from 'shared/ui/typography';

export const DatePickerRange: FC<DatePickerRangeProps> = ({
	selectRange,
	defaultRange,
}) => {
	const {
		daysRange,
		isOpenCalendar,
		timeRange,
		openCalendar,
		selectDaysRangeAndCloseCalendar,
		modifyTimeInDaysRange,
		setDaysRange,
	} = useDatePicker({ selectRange });

	useEffect(() => {
		if (defaultRange) {
			setDaysRange(defaultRange);
		}
	}, [defaultRange, setDaysRange]);

	return (
		<Container>
			<Flex $gap="3px" onClick={openCalendar} $alignItems="center">
				<DateContainer>
					<Flex
						$gap="4px"
						$height="100%"
						$cursor="pointer"
						role="date-input"
						className="date-picker"
					>
						<Image role="image" src={calendarIcon} />
						<Typography pointer>
							{formatWithLocale(
								daysRange?.from,
								'dd MMMM yyyy HH:mm',
							)}
						</Typography>
					</Flex>
				</DateContainer>
				<span>&ndash;</span>
				<DateContainer>
					<Flex
						$gap="4px"
						$height="100%"
						$cursor="pointer"
						role="date-input"
						className="date-picker"
					>
						<Image role="image" src={calendarIcon} />
						<Typography pointer>
							{formatWithLocale(
								daysRange?.to,
								'dd MMMM yyyy HH:mm',
							)}
						</Typography>
					</Flex>
				</DateContainer>
			</Flex>
			<MaginLeft>
				<CalendarDatePicker
					mode="range"
					selectedRange={daysRange}
					onSelectRange={selectDaysRangeAndCloseCalendar}
					isOpenCalendar={isOpenCalendar}
					timePicker={{
						onTimeChange: modifyTimeInDaysRange,
						timeRange,
					}}
				/>
			</MaginLeft>
		</Container>
	);
};
