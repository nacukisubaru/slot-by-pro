import { Timebar } from 'features/hallmapToolbar/timebar';
import { FC } from 'react';
import { GuestsProps } from 'entities/toolbar/guests/ui/types/components';
import {
	selectOrders,
	selectOrdersByTable,
	selectSelectedTable,
} from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import {
	GroupedGuestsCardsList,
	GuestsCardsList,
} from 'entities/toolbar/guests';
import { Typography } from 'shared/ui/typography';
import { MarginBottom } from '../styles';

export const GuestsWaiting: FC<GuestsProps> = ({ select }) => {
	const orders = useAppSelector(selectOrders);
	const ordersByTable = useAppSelector(selectOrdersByTable);
	const selectedTable = useAppSelector(selectSelectedTable);

	if (selectedTable) {
		return (
			<>
				<MarginBottom>
					<Typography textAlignCenter mode="large" isBold>
						Стол №{selectedTable}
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
