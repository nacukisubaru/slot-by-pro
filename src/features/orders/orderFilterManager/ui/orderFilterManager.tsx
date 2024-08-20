import { BasicCard } from "shared/ui/cards/basicCard";
import { DatePickerRange } from "shared/ui/datepicker";
import { CardContent, FilterPanel } from "./styles";
import { TDaysRange } from "shared/types";
import { formatISODate } from "shared/lib/datepicker";
import { usePaginationFilter } from "shared/lib/pagination";
import { Flex } from "shared/ui/flex";
import { TagCard } from "shared/ui/cards/tagCard";
import { MAIN_BG_COLOR, MAIN_COLOR } from "shared/consts";

export const OrderFilterManager = () => {

	const { fetchDataWithDispatch } = usePaginationFilter();

	const getOrdersByDates = (days: TDaysRange) => {
		const daysFrom = days?.from;
		const daysTo = days?.to;

		if (daysFrom && daysTo) {
			fetchDataWithDispatch({
				dt_start__gte: formatISODate(daysFrom),
				dt_end__lte: formatISODate(daysTo),
				page: 1
			});
		}
	}

	return (
		<FilterPanel>
			<BasicCard variant={"main"}>
				<CardContent>
					<Flex>
						<DatePickerRange selectRange={getOrdersByDates} />
						<Flex $gap="5px">
							<TagCard 
								name="тег"
								outputCloseButtonVariant={"white"} 
								variant={"main"}
							/>
							<TagCard 
								name="тег2"
								outputCloseButtonVariant={"white"} 
								variant={"main"}
							/>
						</Flex>
					</Flex>
				</CardContent>
			</BasicCard>
		</FilterPanel>
	);
};
