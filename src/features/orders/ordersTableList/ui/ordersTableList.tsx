import { OrderParticipants, OrderPerson, OrderResources, OrderTags, OrderTime } from "entities/orders";
import { getOrdersByDatesRange } from "entities/orders/model/ordersThunk";
import { selectOrdersGroups } from "entities/orders/model/selectors";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { GridTable, Row } from "shared/ui/gridTable";
import { OrderHeader } from "./orderHeader";
import { GridRows } from "shared/ui/gridTable/types";
import { Typography } from "shared/ui/typography";


export const OrdersTableList = () => {
    const ordersGroups = useAppSelector(selectOrdersGroups);
    const [rows, setRows] = useState<GridRows[]>([]);
    
    useEffect(() => {
        if (ordersGroups.length) {
            console.log({ordersGroups})
            const rowsArray: GridRows[] = ordersGroups.map(orderGroup => {
                return {
                    header: orderGroup.date,
                    rows: orderGroup.orders.map(order => {
                        return {
                            header: order.time,
                            cells: order.ordersList.map(order => [
                                <OrderPerson person={order.person} />,
                                <OrderTime order={order} />,
                                <OrderParticipants order={order} />,
                                <OrderResources order={order} />,
                                <OrderTags order={order} />,
                                'облачко'
                            ])
                        }
                    })
                }
            });
            console.log({rowsArray})
            setRows(rowsArray);
        }
    }, [ordersGroups]);

    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(getOrdersByDatesRange({
            dt_start__lte: '2024-09-05T20:00:00Z',
            dt_end__lte: '2024-09-11T17:45:00Z',
        }));
    }, []);

    return (
        <>
            {rows.length && (
                <GridTable
                    tableRows={rows}
                    gridSettings={{
                        moreSpaceForLastColumn: false,
                        columnSize: 8
                    }}
                    specificColumnSizes={[
                        { index: 3, size: 2 },
                        { index: 5, size: 26 }
                    ]}
                    isLoading={false}
                    error={undefined}
                />
            )}

        </>
    );
}