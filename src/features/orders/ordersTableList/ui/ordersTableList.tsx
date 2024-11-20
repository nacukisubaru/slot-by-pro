import {
	OrderGridTable,
	OrderParticipants,
	OrderPerson,
	OrderResources,
	OrderStatus,
	OrderTime,
} from 'entities/orders';
import {
	selectOrdersError,
	selectOrdersGroups,
} from 'entities/orders/model/selectors';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { GridRows } from 'shared/ui/gridTable/types';
import { OrderTimeHeader } from './headers/orderTimeHeader/orderTimeHeader';
import { OrderDateHeader } from './headers/orderDateHeader/orderDateHeader';
import { OrderNotesMarker } from 'entities/orders';
import { Tags } from 'entities/tags';
import { Flex } from 'shared/ui/flex';
import { OrderEdit } from 'entities/orders/ui/ordersTableColumns/orderEdit/orderEdit';
import { OrderConfirm } from 'entities/orders/ui/ordersTableColumns/orderConfirm/orderConfirm';

export const OrdersTableList = () => {
	const ordersGroups = useAppSelector(selectOrdersGroups);
	const error = useAppSelector(selectOrdersError);

	const [rows, setRows] = useState<GridRows[]>([]);

	useEffect(() => {
		if (ordersGroups.length) {
			const rowsArray = ordersGroups.map(orderGroup => {
				return {
					header: (
						<OrderDateHeader date={orderGroup.date} withShadow />
					),
					rows: orderGroup.orders.map(order => {
						return {
							header: <OrderTimeHeader time={order.time} />,
							cells: order?.ordersList?.map(order => {
								return {
									id: order.id,
									fields: [
										<OrderPerson
											person={order.person}
											width="18vw"
										/>,
										<Flex $direction="column">
											<OrderTime order={order} />
											<OrderParticipants order={order} />
										</Flex>,
										<OrderResources order={order} />,
										<Tags
											tags={order.tags}
											tagsFor={'order'}
											currentEntityId={order.id}
										/>,
										<OrderConfirm order={order}/>,
										<OrderEdit order={order} />,
										<OrderNotesMarker order={order} />
									],
								};
							}),
						};
					}),
				};
			});

			setRows(rowsArray);
		} else {
			setRows([]);
		}
	}, [ordersGroups]);

	return (
		<OrderGridTable
			tableRows={rows}
			columnCount={7}
			gridSettings={{
				moreSpaceForLastColumn: false,
				columnSize: 8,
			}}
			specificColumnSizes={[
				{ index: 1, size: 4 },
				{ index: 2, size: 2 },
				{ index: 3, size: 1 },
				{ index: 4, size: 9 },
				{ index: 5, size: 0.5 },
				{ index: 6, size: 0.5 },
				{ index: 7, size: 0.5 },
			]}
			gridStyles={{
				rowPadding: '8px 10px',
				rowsHeight: 'calc(100vh - 140px)',
				rowMargin: '0px',
				rowCorners: '0px',
			}}
			error={error}
		/>
	);
};
