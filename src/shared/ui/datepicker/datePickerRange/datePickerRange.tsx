import { FC, useEffect } from 'react';
import { useDatePicker } from 'shared/lib/datepicker';
import { InputText } from 'shared/ui/Inputs/Input';
import { Container, InputWrapper, MaginLeft } from './styles';
import { CalendarDatePicker } from '../calendarDatePicker/calendarDatePicker/calendarDatePicker';
import { DatePickerRangeProps } from 'shared/types';
import { formatWithLocale } from 'shared/lib/datepicker/helpers/dateHelper';
import { Flex } from 'shared/ui/flex';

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
			<Flex $gap="12px" $wrap="wrap">
				<InputWrapper onClick={openCalendar}>
					<InputText
						role="date-input"
						className="date-picker"
						value={
							`${formatWithLocale(
								daysRange?.from,
								'dd MMMM yyyy HH:mm',
							)} - ${formatWithLocale(
								daysRange?.to,
								'dd MMMM yyyy HH:mm',
							)}	` 
						}
						$height="28px"
						$padding="0 0 0 31px"
						$fontSize="15px"
						$cursorPointer={true}
						readOnly
					/>
				</InputWrapper>
				{/* <InputWrapper onClick={openCalendar}>
					<InputText
						role="date-input"
						className="date-picker"
						value={formatWithLocale(
							daysRange?.to,
							'dd MMMM yyyy HH:mm',
						)}
						$height="28px"
						$width="initial"
						$padding="0 0 0 31px"
						$fontSize="15px"
						$cursorPointer={true}
						readOnly
					/>
				</InputWrapper> */}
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
