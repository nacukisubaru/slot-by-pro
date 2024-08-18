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
import { AsyncThunk } from "@reduxjs/toolkit";

export const OrdersTableList = () => {
    const ordersGroups = useAppSelector(selectOrdersGroups);
    const loader = useAppSelector(selectOrdersGroupsLoader);
    const error = useAppSelector(selectOrdersError);
    const dispatch = useAppDispatch();
    const {open} = useOrderInfo();
    const {
        fetchDataWithDispatch,
        loadMore,
        isLoading
    } = usePagination(getOrdersByDatesRange as AsyncThunk<any, any, any>);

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
                                        <OrderResources 
                                            order={order}
                                        />,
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
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        const dayAfterTomorrow = new Date(today);
        dayAfterTomorrow.setUTCDate(dayAfterTomorrow.getUTCDate() + 2);
        dayAfterTomorrow.setUTCHours(0, 0, 0, 0);

        fetchDataWithDispatch({
            dt_start__lte: today.toISOString(),
            dt_end__lte: dayAfterTomorrow.toISOString(),
            page: 1
        });

    }, [fetchDataWithDispatch]);

    useEffect(() => {
        if (!isCalledGetOrderFunc.current) {
            getOrdersByCurrentDate();
            isCalledGetOrderFunc.current = true;
        }
    }, [getOrdersByCurrentDate, isCalledGetOrderFunc]);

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
            highlightCardAfterClick={true}
            onClickOnCard={selectOrder}
            specificColumnSizes={[
                { index: 2, size: 25 },
                { index: 3, size: 4 },
                { index: 4, size: 42 },
                { index: 5, size: 82 }
            ]}
            onScrollEnd={loadMore}
            isLoading={loader}
            isLoadingBottom={isLoading}
            error={error}
        />
    );
}