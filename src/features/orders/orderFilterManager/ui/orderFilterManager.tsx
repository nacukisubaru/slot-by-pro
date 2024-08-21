import { BasicCard } from 'shared/ui/cards/basicCard';
import { DatePickerRange } from 'shared/ui/datepicker';
import { CardContent, FilterPanel, MarginLeftAuto } from './styles';
import { TDaysRange } from 'shared/types';
import { formatISODate } from 'shared/lib/datepicker';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Flex } from 'shared/ui/flex';
import { TagCard } from 'shared/ui/cards/tagCard';
import { OrderFilterButton } from './orderFilterButton';
import { ButtonText } from 'shared/ui/buttons/buttonText';

export const OrderFilterManager = () => {
	const { fetchDataWithDispatch } = usePaginationFilter();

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

	return (
		<FilterPanel>
			<BasicCard variant={'main'}>
				<CardContent>
					<Flex $gap="55px" $alignItems="center">
						<DatePickerRange selectRange={getOrdersByDates} />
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
