import {
	OrderGridTable,
	OrderNotesMarker,
	OrderParticipants,
	OrderPerson,
	OrderTime,
	OrderVisitDate,
	selectLoaderWaitingOrders,
	selectWaitingOrders,
} from 'entities/orders';
import { Tags } from 'entities/tags';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { GridRows } from 'shared/ui/gridTable';

export const OrderWaitingList = () => {
	const [rows, setRows] = useState<GridRows[]>([]);

	const orders = useAppSelector(selectWaitingOrders);
	const loader = useAppSelector(selectLoaderWaitingOrders);

	useEffect(() => {
		if (orders.length) {
			const ordersMap = orders.map(order => {
				return {
					id: order.id,
					fields: [
						<OrderPerson person={order.person} />,
						<OrderTime order={order} />,
						<OrderParticipants order={order} />,
						<OrderVisitDate order={order} includeCalendarIcon={true} />,
						<Tags
							tags={order.tags}
							tagsFor={'order'}
							currentEntityId={order.id}
						/>,
						<OrderNotesMarker order={order} />,
					],
				};
			});

			setRows([{ rows: [{ cells: ordersMap }] }]);
		} else {
			setRows([]);
		}
	}, [orders]);

	return (
		<OrderGridTable
			tableRows={rows}
			columnCount={6}
			gridSettings={{
				moreSpaceForLastColumn: false,
				columnSize: 8,
			}}
			isLoading={loader}
			error={null}
		/>
	);
};
