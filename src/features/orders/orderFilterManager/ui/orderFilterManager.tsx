import { BasicCard } from 'shared/ui/cards/basicCard';
import { DatePickerRange } from 'shared/ui/datepicker';
import { CardContent, FilterPanel, MarginLeftAuto } from './styles';
import { TDaysRange } from 'shared/types';
import { formatISODate, getDateRangeFromToday } from 'shared/lib/datepicker';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Flex } from 'shared/ui/flex';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { useCallback, useEffect, useRef, useState } from 'react';
import { OrderFilterTags } from './orderFilterTags';
import { Filter } from 'entities/orders';

import { FilterButton } from 'shared/ui/pagination';
import { PaginationHook } from 'shared/lib/pagination';

export const OrderFilterManager = () => {
	const { fetchDataWithDispatch, resetFilters } =
		usePaginationFilter() as PaginationHook;

	const filter = usePaginationFilter()?.filters as Filter;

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
		const [from, to] = getDateRangeFromToday();
		setDefaultDatesRange({
			from,
			to,
		});
	}, []);

	const getOrdersByCurrentDate = useCallback(async () => {
		const [today, dayAfterTomorrow] = getDateRangeFromToday(true);
		fetchDataWithDispatch({
			dt_start__gte: today.toISOString(),
			dt_end__lte: dayAfterTomorrow.toISOString(),
			page: 1,
		});
	}, [fetchDataWithDispatch]);

	useEffect(() => {
		if (!isCalledSetDateRange.current) {
			setDateRange();
			getOrdersByCurrentDate();
			isCalledSetDateRange.current = true;
		}
	}, [setDateRange, getOrdersByCurrentDate]);

	const resetAllFilters = () => {
		const newFilters: Filter = {
			dt_start__gte: filter.dt_start__gte,
			dt_end__lte: filter.dt_end__lte,
		};

		resetFilters({ newFilters, withRequest: true });
	};

	return (
		<FilterPanel>
			<BasicCard variant={'main'}>
				<CardContent>
					<Flex $alignItems="center" $gap="42px" $height="35px">
						<DatePickerRange
							selectRange={getOrdersByDates}
							defaultRange={defaultDatesRange}
						/>
						<Flex $gap="8px" $alignItems="center">
							<FilterButton countExcludeFilters={3} />
							<Flex $wrap="wrap" $gap="5px">
								<OrderFilterTags />
							</Flex>
						</Flex>
						{Object.keys(filter).length - 3 > 0 && (
							<MarginLeftAuto>
								<ButtonText onClick={resetAllFilters}>
									Сбросить
								</ButtonText>
							</MarginLeftAuto>
						)}
					</Flex>
				</CardContent>
			</BasicCard>
		</FilterPanel>
	);
};
