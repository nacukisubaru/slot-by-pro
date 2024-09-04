import { BasicCard } from 'shared/ui/cards/basicCard';
import { DatePickerRange } from 'shared/ui/datepicker';
import { CardContent, FilterPanel, MarginLeftAuto } from './styles'
import { TDaysRange } from 'shared/types';
import { formatISODate, getDateRangeFromToday } from 'shared/lib/datepicker';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Flex } from 'shared/ui/flex';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { Filter } from 'entities/orders';

import { FilterButton } from 'shared/ui/pagination';
import { PaginationHook, TNameMapValue } from 'shared/lib/pagination';
import { FilterTags } from './filterTags';

interface FilterManagerProps {
    dateFilter?: { start: string, end: string };
    filterTagsNames: Map<string, TNameMapValue>;
}

export const FilterManager: FC<FilterManagerProps> = ({
    dateFilter,
    filterTagsNames
}) => {
    const { fetchDataWithDispatch, resetFilters } =
        usePaginationFilter() as PaginationHook;

    const filter = usePaginationFilter()?.filters as Filter;

    const [defaultDatesRange, setDefaultDatesRange] = useState<TDaysRange>();
    const isCalledSetDateRange = useRef(false);

    const getOrdersByDates = (days: TDaysRange) => {
        if (dateFilter?.start && dateFilter?.end) {
            const daysFrom = days?.from;
            const daysTo = days?.to;

            if (daysFrom && daysTo) {
                fetchDataWithDispatch({
                    [dateFilter.start]: formatISODate(daysFrom),
                    [dateFilter.end]: formatISODate(daysTo),
                    page: 1,
                });
            }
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
        if (dateFilter?.start && dateFilter?.end) {
            const [today, dayAfterTomorrow] = getDateRangeFromToday(true);
            fetchDataWithDispatch({
                [dateFilter.start]: today.toISOString(),
                [dateFilter.end]: dayAfterTomorrow.toISOString(),
                page: 1,
            });
        }
    }, [fetchDataWithDispatch]);

    useEffect(() => {
        if (!isCalledSetDateRange.current) {
            if (dateFilter?.start && dateFilter?.end) {
                setDateRange();
                getOrdersByCurrentDate();
            } else {
                fetchDataWithDispatch();
            }

            isCalledSetDateRange.current = true;
        }
    }, [setDateRange, getOrdersByCurrentDate, dateFilter]);

    const resetAllFilters = () => {
        let newFilters: Filter = {};

        if (dateFilter?.start && dateFilter?.end) {
            newFilters = {
                [dateFilter.start]: filter.dt_start__gte,
                [dateFilter.end]: filter.dt_end__lte,
            }
        }

        resetFilters({ newFilters, withRequest: true });
    };

    return (
        <FilterPanel>
            <BasicCard variant={'main'}>
                <CardContent>
                    <Flex $alignItems="center" $gap="42px" $minHeight='40px'>
                        {dateFilter?.start && dateFilter?.end && (
                            <DatePickerRange
                                selectRange={getOrdersByDates}
                                defaultRange={defaultDatesRange}
                            />
                        )}
                        <Flex $gap="8px" $alignItems="center">
                            <FilterButton countExcludeFilters={3} />
                            <Flex $wrap="wrap" $gap="5px">
                                <FilterTags names={filterTagsNames} />
                            </Flex>
                        </Flex>
                        {Object.keys(filter).length - (dateFilter ?  3 : 1) > 0 && (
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
