import {
	OrderGridTable,
	OrderNotesMarker,
	OrderPerson,
	OrderTags,
	OrderTime,
	OrderVisitDate,
	selectOrders,
	selectOrdersError,
	selectOrdersLoader,
} from 'entities/orders';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { GridRows } from 'shared/ui/gridTable';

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
					<OrderVisitDate order={order} />,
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
			isLoading={loader}
			error={error}
		/>
	);
};
