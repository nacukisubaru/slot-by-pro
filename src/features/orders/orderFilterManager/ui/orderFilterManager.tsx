import { BasicCard } from 'shared/ui/cards/basicCard';
import { DatePickerRange } from 'shared/ui/datepicker';
import { CardContent, FilterPanel, MarginLeftAuto } from './styles';
import { TDaysRange } from 'shared/types';
import { formatISODate, getDateRangeFromToday } from 'shared/lib/datepicker';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Flex } from 'shared/ui/flex';
import { TagCard } from 'shared/ui/cards/tagCard';
import { OrderFilterButton } from './orderFilterButton';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { useCallback, useEffect, useRef, useState } from 'react';

export const OrderFilterManager = () => {
	const { fetchDataWithDispatch } = usePaginationFilter();
	const [defaultDatesRange, setDefaultDatesRange] = useState<TDaysRange>();
	const isCalledSetDateRange = useRef(false);

	const getOrdersByDates = (days: TDaysRange) => {
		const daysFrom = days?.from;
		const daysTo = days?.to;

		if (daysFrom && daysTo) {
			fetchDataWithDispatch({
				dt_start__gte: formatISODate(daysFrom),
				dt_end__lte: formatISODate(daysTo),
				page: 1,
			});
		}
	};

	const setDateRange = useCallback(async () => {
		const [from, to] = getDateRangeFromToday(2, true);
		setDefaultDatesRange({
			from,
			to,
		});
	}, []);

	useEffect(() => {
		if (!isCalledSetDateRange.current) {
			setDateRange();
			isCalledSetDateRange.current = true;
		}
	}, [setDateRange]);

	return (
		<FilterPanel>
			<BasicCard variant={'main'}>
				<CardContent>
					<Flex $gap="55px" $alignItems="center">
						<DatePickerRange
							selectRange={getOrdersByDates}
							defaultRange={defaultDatesRange}
						/>
						<Flex $gap="8px">
							<OrderFilterButton />
							<TagCard
								name="тег"
								outputCloseButtonVariant={'white'}
								variant={'main'}
							/>
							<TagCard
								name="тег2"
								outputCloseButtonVariant={'white'}
								variant={'main'}
							/>
						</Flex>
						<MarginLeftAuto>
							<ButtonText>Сбросить</ButtonText>
						</MarginLeftAuto>
					</Flex>
				</CardContent>
			</BasicCard>
		</FilterPanel>
	);
};
