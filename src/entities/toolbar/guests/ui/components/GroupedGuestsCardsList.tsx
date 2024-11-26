import { FC } from 'react';
import { GroupedGuestsCardsListProps } from '../types/components';
import { GuestCardContainer } from '../styles/card';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { withPreloader } from 'shared/ui/spinner';
import { GuestsGroup } from './GuestsGroup';
import { useAppSelector } from 'shared/lib/store';
import { selectLoadingError } from 'entities/orders/model/selectors';

const GroupedGuestsCardsListComponent: FC<GroupedGuestsCardsListProps> = ({
	select,
	orderGroups,
}) => {
	const loadingError = useAppSelector(selectLoadingError)

	if (!orderGroups.length) {
		return (
			<GuestCardContainer>
				<Flex $justify="center" $height="100%" $alignItems="center">
					<Typography mode="large">{loadingError || 'Нет данных'}</Typography>
				</Flex>
			</GuestCardContainer>
		);
	}

	return (
		<GuestCardContainer>
			{orderGroups.map(orderGroup => (
				<GuestsGroup
					key={orderGroup.date}
					orderGroup={orderGroup}
					select={select}
				/>
			))}
		</GuestCardContainer>
	);
};

export const GroupedGuestsCardsList = withPreloader(
	GroupedGuestsCardsListComponent,
);
