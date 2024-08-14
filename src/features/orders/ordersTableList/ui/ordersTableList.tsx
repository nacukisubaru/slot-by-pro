import { OrderParticipants, OrderPerson, OrderResources, OrderTags, OrderTime, useOrderInfo } from "entities/orders";
import { getOrder, getOrdersByDatesRange } from "entities/orders/model/ordersThunk";
import { selectOrdersError, selectOrdersGroups, selectOrdersGroupsLoader } from "entities/orders/model/selectors";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { GridTable } from "shared/ui/gridTable";
import { GridRows } from "shared/ui/gridTable/types";
import { OrderTimeHeader } from "./headers/orderTimeHeader/orderTimeHeader";
import { OrderDateHeader } from "./headers/orderDateHeader/orderDateHeader";

export const OrdersTableList = () => {
    const ordersGroups = useAppSelector(selectOrdersGroups);
    const loader = useAppSelector(selectOrdersGroupsLoader);
    const error = useAppSelector(selectOrdersError);
    const {open} = useOrderInfo();

    const [rows, setRows] = useState<GridRows[]>([]);

    useEffect(() => {
        if (ordersGroups.length) {
            const rowsArray: GridRows[] = ordersGroups.map(orderGroup => {
                return {
                    header: <OrderDateHeader date={orderGroup.date} />,
                    rows: orderGroup.orders.map(order => {
                        return {
                            header: <OrderTimeHeader time={order.time} />,
                            cells: order.ordersList.map(order => {
                                return {
                                    id: order.id,
                                    fields: [
                                        <OrderPerson person={order.person} />,
                                        <OrderTime order={order} />,
                                        <OrderParticipants order={order} />,
                                        <OrderResources order={order} />,
                                        <OrderTags order={order} />,
                                        'облачко'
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

    const dispatch = useAppDispatch();
    useEffect(() => {
        new Date();
        dispatch(getOrdersByDatesRange({
            dt_start__lte: '2024-09-05T20:00:00Z',
            dt_end__lte: '2024-09-11T17:45:00Z',
        }));
    }, []);

    const selectOrder = (id: number) => {
        dispatch(getOrder({id}));
        open();
    }

    return (
        <>
            {rows.length > 0 && (
                <GridTable
                    tableRows={rows}
                    gridSettings={{
                        moreSpaceForLastColumn: false,
                        columnSize: 8
                    }}
                    onClickOnCard={selectOrder}
                    specificColumnSizes={[
                        { index: 3, size: 2 },
                        { index: 5, size: 26 }
                    ]}
                    isLoading={loader}
                    error={error}
                />
            )}

        </>
    );
}