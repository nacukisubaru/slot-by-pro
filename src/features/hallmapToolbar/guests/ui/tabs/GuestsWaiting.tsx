import { Timebar } from 'features/hallmapToolbar/timebar';
import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import {
	selectOrders,
	selectOrdersByTable,
	selectLoadedTable,
} from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import {
	GroupedGuestsCardsList,
	GuestsCardsList,
} from 'entities/toolbar/guests';
import { Typography } from 'shared/ui/typography';
import { MarginBottom } from '../styles';

export const GuestsWaiting: FC<GuestsTabProps> = ({ select }) => {
	const orders = useAppSelector(selectOrders);
	const ordersByTable = useAppSelector(selectOrdersByTable);
	const loadedTable = useAppSelector(selectLoadedTable);

	if (loadedTable) {
		return (
			<>
				<MarginBottom>
					<Typography textAlignCenter mode="large" isBold>
						Стол №{loadedTable}
					</Typography>
				</MarginBottom>
				<GroupedGuestsCardsList
					orderGroups={ordersByTable}
					select={select}
				/>
			</>
		);
	}

	return (
		<>
			<Timebar />
			<GuestsCardsList orders={orders} select={select} />
		</>
	);
};
