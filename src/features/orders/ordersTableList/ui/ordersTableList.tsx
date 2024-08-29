import {
	deselectOrderId,
	OrderParticipants,
	OrderPerson,
	OrderResources,
	OrderTags,
	OrderTime,
	useOrderInfo,
} from 'entities/orders';
import { getOrder } from 'entities/orders/model/ordersThunk';
import {
	selectOrdersError,
	selectOrdersGroups,
	selectOrdersGroupsLoader,
} from 'entities/orders/model/selectors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { GridTable } from 'shared/ui/gridTable';
import { GridRows } from 'shared/ui/gridTable/types';
import { OrderTimeHeader } from './headers/orderTimeHeader/orderTimeHeader';
import { OrderDateHeader } from './headers/orderDateHeader/orderDateHeader';
import { OrderNotesMarker } from 'entities/orders';
import { usePaginationFilter } from 'shared/lib/pagination';
import { getDateRangeFromToday } from 'shared/lib/datepicker';

export const OrdersTableList = () => {
	const ordersGroups = useAppSelector(selectOrdersGroups);
	const loader = useAppSelector(selectOrdersGroupsLoader);
	const error = useAppSelector(selectOrdersError);
	const dispatch = useAppDispatch();
	const { open, close, isOpen } = useOrderInfo();

	const { fetchDataWithDispatch, loadMore, isLoading } =
		usePaginationFilter();

	const [rows, setRows] = useState<GridRows[]>([]);
	const isCalledGetOrderFunc = useRef(false);

	const [currentRowId, setCurrentRowId] = useState<number | undefined>(
		undefined,
	);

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
										<OrderPerson person={order.person} />,
										<OrderTime order={order} />,
										<OrderParticipants order={order} />,
										<OrderResources order={order} />,
										<OrderTags order={order} />,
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

	const getOrdersByCurrentDate = useCallback(async () => {
		const [today, dayAfterTomorrow] = getDateRangeFromToday(true);
		fetchDataWithDispatch({
			dt_start__gte: today.toISOString(),
			dt_end__lte: dayAfterTomorrow.toISOString(),
			page: 1,
		});
	}, [fetchDataWithDispatch]);

	useEffect(() => {
		if (!isCalledGetOrderFunc.current) {
			getOrdersByCurrentDate();
			isCalledGetOrderFunc.current = true;
		}
	}, [getOrdersByCurrentDate, isCalledGetOrderFunc]);

	const selectOrder = (id: number) => {
		dispatch(getOrder({ id }));
		open();
		setCurrentRowId(id);
	};

	useEffect(() => {
		if (!isOpen) {
			setCurrentRowId(undefined);
			dispatch(deselectOrderId());
		}
	}, [isOpen, dispatch]);

	useEffect(() => {
		if (ordersGroups) {
			setCurrentRowId(undefined);
			close();
			dispatch(deselectOrderId());
		}
	}, [ordersGroups, close, dispatch]);

	return (
		<GridTable
			tableRows={rows}
			columnCount={6}
			gridSettings={{
				moreSpaceForLastColumn: false,
				columnSize: 8,
			}}
			onClickOnCard={selectOrder}
			specificColumnSizes={[
				{ index: 2, size: 25 },
				{ index: 3, size: 12 },
				{ index: 4, size: 42 },
				{ index: 5, size: 82 },
			]}
			selectedRowId={currentRowId}
			onScrollEnd={loadMore}
			isLoading={loader}
			isLoadingBottom={isLoading}
			error={error}
		/>
	);
};
