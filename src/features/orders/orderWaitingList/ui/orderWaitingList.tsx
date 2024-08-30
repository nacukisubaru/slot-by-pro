import {
	OrderGridTable,
	OrderNotesMarker,
	OrderPerson,
	OrderTags,
	OrderTime,
	selectOrders,
	selectOrdersError,
	selectOrdersLoader,
} from 'entities/orders';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { GridRows } from 'shared/ui/gridTable';
import { Typography } from 'shared/ui/typography';

export const OrderWaitingList = () => {
	const [rows, setRows] = useState<GridRows[]>([]);

	const orders = useAppSelector(selectOrders);
	const loader = useAppSelector(selectOrdersLoader);
	const error = useAppSelector(selectOrdersError);

	useEffect(() => {
		const ordersMap = orders.map(order => {
			return {
				id: order.id,
				fields: [
					<OrderPerson person={order.person} />,
					<OrderTime order={order} />,
					<Typography>{order.dt_start}</Typography>,
					<OrderTags order={order} />,
					<OrderNotesMarker order={order} />,
				],
			};
		});

		setRows([{ rows: [{ cells: ordersMap }] }]);
	}, [orders]);

	return (
		<OrderGridTable
			tableRows={rows}
			columnCount={5}
			gridSettings={{
				moreSpaceForLastColumn: false,
				columnSize: 8,
			}}
			// specificColumnSizes={[
			//     { index: 2, size: 25 },
			//     { index: 3, size: 12 },
			//     { index: 4, size: 42 },
			//     { index: 5, size: 82 },
			// ]}
			isLoading={loader}
			error={error}
		/>
	);
};
