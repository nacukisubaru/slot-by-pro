import { FC } from 'react';
import { useDatePicker } from 'shared/lib/datepicker';
import { InputText } from 'shared/ui/Inputs/Input';
import { Container, InputWrapper, MaginLeft } from './styles';
import { CalendarDatePicker } from '../calendarDatePicker/calendarDatePicker';
import { DatePickerRangeProps } from 'shared/types';
import { formatWithLocale } from 'shared/lib/datepicker/dateHelper';
import { Flex } from 'shared/ui/flex';

export const DatePickerRange: FC<DatePickerRangeProps> = ({ selectRange }) => {
	const {
		daysRange,
		isOpenCalendar,
		openCalendar,
		selectDaysRangeAndCloseCalendar,
	} = useDatePicker({ selectRange });

	return (
		<Container>
			<Flex>
				<InputWrapper onClick={openCalendar}>
					<InputText
						role="date-input"
						className="date-picker"
						value={formatWithLocale(
							daysRange?.from,
							'dd MMMM yyyy',
						)}
						$width="66%"
						$height="28px"
						$padding="0 0 0 31px"
						$fontSize="15px"
						$cursorPointer={true}
						readOnly
					/>
				</InputWrapper>
				<InputWrapper onClick={openCalendar}>
					<InputText
						role="date-input"
						className="date-picker"
						value={formatWithLocale(daysRange?.to, 'dd MMMM yyyy')}
						$width="66%"
						$height="28px"
						$padding="0 0 0 31px"
						$fontSize="15px"
						$cursorPointer={true}
						readOnly
					/>
				</InputWrapper>
			</Flex>
			<MaginLeft>
				<CalendarDatePicker
					mode="range"
					selectedRange={daysRange}
					onSelectRange={selectDaysRangeAndCloseCalendar}
					isOpenCalendar={isOpenCalendar}
				/>
			</MaginLeft>
		</Container>
	);
};
