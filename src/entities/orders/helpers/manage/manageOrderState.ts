import { Order, OrderGroup } from "entities/orders/model/types";

export const groupOrdersByDate = (ordersList: Order[], state: { ordersGroups: OrderGroup[] }) => {
    const ordersGroupsLength = state.ordersGroups.length;
    const lastOrderTable = state.ordersGroups[ordersGroupsLength - 1];
    const ordersFromLastOrder = lastOrderTable?.list[0];

    const newOrdersMap = new Map<string, Order[]>();

    const extractDate = (isoString: string) => isoString.split('T')[0];

    ordersList.forEach((order) => {
        const orderDate = extractDate(order.dt_start);
        const lastOrderDate = ordersFromLastOrder ? extractDate(ordersFromLastOrder.dt_start) : null;

        if (!lastOrderDate || lastOrderDate !== orderDate) {
            if (!newOrdersMap.has(orderDate)) {
                newOrdersMap.set(orderDate, []);
            }
            newOrdersMap.get(orderDate)!.push(order);
        } else {
            if (!lastOrderTable.list.some(o => extractDate(o.dt_start) === orderDate)) {
                lastOrderTable.list = lastOrderTable.list.concat(order);
            }
        }
    });

    const newOrders = Array.from(newOrdersMap.entries()).map(([date, orders]) => ({
        date,
        list: orders
    }));

    if (newOrders.length) {
        state.ordersGroups.push(...newOrders);
    }
}