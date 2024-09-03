import { BasicCard } from 'shared/ui/cards/basicCard';
import { CardContent, FilterPanel, MarginLeftAuto } from './styles';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Flex } from 'shared/ui/flex';
import { ButtonText } from 'shared/ui/buttons/buttonText';;
import { Filter } from 'entities/orders';

import { PersonFilterTags } from './personFilterTags';
import { PaginationHook } from 'shared/lib/pagination';
import { FilterButton } from 'shared/ui/pagination';
import { useEffect } from 'react';

export const PersonFilterManager = () => {
	const { fetchDataWithDispatch, resetFilters } =
		usePaginationFilter() as PaginationHook;

	const filter = usePaginationFilter()?.filters as Filter;

    useEffect(() => {
        fetchDataWithDispatch();
    }, []);

	const resetAllFilters = () => {
		resetFilters({ withRequest: true });
	};

	return (
		<FilterPanel>
			<BasicCard variant={'main'}>
				<CardContent>
					<Flex $alignItems="center" $gap="42px" $height="35px">
						<Flex $gap="8px" $alignItems="center">
							<FilterButton />
							<Flex $wrap="wrap" $gap="5px">
								<PersonFilterTags />
							</Flex>
						</Flex>
						{Object.keys(filter).length > 0 && (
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
