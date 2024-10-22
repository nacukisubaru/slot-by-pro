import {
	OrderGridTable,
	OrderParticipants,
	OrderPerson,
	OrderResources,
	OrderTime,
} from 'entities/orders';
import {
	selectOrdersError,
	selectOrdersGroups,
	selectOrdersGroupsLoader,
} from 'entities/orders/model/selectors';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { GridRows } from 'shared/ui/gridTable/types';
import { OrderTimeHeader } from './headers/orderTimeHeader/orderTimeHeader';
import { OrderDateHeader } from './headers/orderDateHeader/orderDateHeader';
import { OrderNotesMarker } from 'entities/orders';
import { Tags } from 'entities/tags';
import { Flex } from 'shared/ui/flex';

export const OrdersTableList = () => {
	const ordersGroups = useAppSelector(selectOrdersGroups);
	const loader = useAppSelector(selectOrdersGroupsLoader);
	const error = useAppSelector(selectOrdersError);

	const [rows, setRows] = useState<GridRows[]>([]);

	useEffect(() => {
		if (ordersGroups.length) {
			const rowsArray = ordersGroups.map(orderGroup => {
				return {
					header: <OrderDateHeader date={orderGroup.date} />,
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
										<OrderNotesMarker order={order} />,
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

	useEffect(() => {
		if (rows.length && loader === false) {
			const scrollListToLast = () => {
				const lastOrderGroup = ordersGroups[ordersGroups.length - 1];
				const dateHeader = document.getElementById(
					`date-header-${lastOrderGroup.date}`,
				);
				dateHeader?.scrollIntoView();
			};

			setTimeout(() => {
				scrollListToLast();
			}, 500);
		}
	}, [rows, ordersGroups, loader]);

	return (
		<OrderGridTable
			tableRows={rows}
			columnCount={5}
			gridSettings={{
				moreSpaceForLastColumn: false,
				columnSize: 8,
			}}
			specificColumnSizes={[
				{ index: 2, size: 4 },
				{ index: 3, size: 4 },
				{ index: 4, size: 9 },
				{ index: 5, size: 1 },
			]}
			gridStyles={{
				rowPadding: '8px 10px',
			}}
			isLoading={loader}
			error={error}
		/>
	);
};
