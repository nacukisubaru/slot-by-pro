import { Timebar } from 'features/hallmapToolbar/timebar';
import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import {
	selectOrders,
	selectOrdersByTable,
	selectLoadedTable,
	selectOrdersError,
} from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { Typography } from 'shared/ui/typography';
import { MarginBottom } from '../styles';
import {
	GroupedGuestsCardsList,
	GuestsCardsList,
} from 'entities/toolbar/guests';

export const GuestsWaiting: FC<GuestsTabProps> = ({ select }) => {
	const orders = useAppSelector(selectOrders);
	const ordersByTable = useAppSelector(selectOrdersByTable);
	const loadedTable = useAppSelector(selectLoadedTable);

	const error = useAppSelector(selectOrdersError);

	if (loadedTable) {
		return (
			<>
				<MarginBottom>
					<Typography
						mode="h2"
						isBold
						colorVariant="main"
						textAlignCenter
					>
						Стол {loadedTable}
					</Typography>
				</MarginBottom>
				<GroupedGuestsCardsList
					orderGroups={ordersByTable}
					select={select}
					isLoading={false}
					error={error}
				/>
			</>
		);
	}

	return (
		<>
			<Timebar />
			<GuestsCardsList
				orders={orders}
				select={select}
				isLoading={false}
				error={error}
			/>
		</>
	);
};
