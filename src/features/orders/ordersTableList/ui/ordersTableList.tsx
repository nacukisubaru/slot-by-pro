import { OrderParticipants, OrderPerson, OrderResources, OrderTags, OrderTime, useOrderInfo } from "entities/orders";
import { getOrder, getOrdersByDatesRange } from "entities/orders/model/ordersThunk";
import { selectOrdersError, selectOrdersGroups, selectOrdersGroupsLoader } from "entities/orders/model/selectors";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { GridTable } from "shared/ui/gridTable";
import { GridRows } from "shared/ui/gridTable/types";
import { OrderTimeHeader } from "./headers/orderTimeHeader/orderTimeHeader";
import { OrderDateHeader } from "./headers/orderDateHeader/orderDateHeader";
import { OrderNotesMarker } from "entities/orders";
import { usePagination } from "shared/lib/pagination";

export const OrdersTableList = () => {
    const ordersGroups = useAppSelector(selectOrdersGroups);
    const loader = useAppSelector(selectOrdersGroupsLoader);
    const error = useAppSelector(selectOrdersError);
    const dispatch = useAppDispatch();
    const {open} = useOrderInfo();
    const {updateFilters, fetchDataWithDispatch} = usePagination(getOrdersByDatesRange);

    const [rows, setRows] = useState<GridRows[]>([]);
    const isCalledGetOrderFunc = useRef(false);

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
                                        <OrderNotesMarker order={order} />
                                    ]
                                }
                            })
                        }
                    })
                }
            });
            setRows(rowsArray);
        }
    }, [ordersGroups]);

    const getOrdersByCurrentDate = useCallback(async () => {
        if (!isCalledGetOrderFunc.current) {
            const today = new Date();
            today.setUTCHours(0, 0, 0, 0);

            const dayAfterTomorrow = new Date(today);
            dayAfterTomorrow.setUTCDate(dayAfterTomorrow.getUTCDate() + 2);
            dayAfterTomorrow.setUTCHours(0, 0, 0, 0);

            dispatch(getOrdersByDatesRange({
                // dt_start__lte: today.toISOString(),
                // dt_end__lte: dayAfterTomorrow.toISOString(),
                page: 1
            }));

            // await updateFilters({
            //     dt_start__lte: today.toISOString(),
            //     dt_end__lte: dayAfterTomorrow.toISOString(),
            // });

            // fetchDataWithDispatch();

            isCalledGetOrderFunc.current = true;
        }
    }, [dispatch, isCalledGetOrderFunc]);

    useEffect(() => {
        getOrdersByCurrentDate();
    }, [getOrdersByCurrentDate]);

    const selectOrder = (id: number) => {
        dispatch(getOrder({id}));
        open();
    }

    return (
        <GridTable
            tableRows={rows}
            columnCount={6}
            gridSettings={{
                moreSpaceForLastColumn: false,
                columnSize: 8
            }}
            onClickOnCard={selectOrder}
            specificColumnSizes={[
                { index: 5, size: 26 }
            ]}
            onScrollEnd={() => {
                dispatch(getOrdersByDatesRange({
                    page: 2
                }));
            }}
            isLoading={loader}
            error={error}
        />
    );
}