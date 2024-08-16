import { Order, OrderGroup } from "entities/orders/model/types";
import { formatWithLocale } from "shared/lib/datepicker";
import { formatTime, FormatTimeObject } from "shared/lib/time";

export const groupOrdersByDate = (ordersList: Order[], state: { ordersGroups: OrderGroup[] }) => {
    const ordersGroupsLength = state.ordersGroups.length;
    const lastOrderTable = ordersGroupsLength > 0 ? state.ordersGroups[ordersGroupsLength - 1] : null;

    // A nested map: { date -> { time -> Order[] } }
    const newOrdersMap = new Map<string, Map<string, Order[]>>();

    ordersList.forEach((order) => {
        const formattedTime = formatTime({ time: order.dt_start, byUtc: true }) as FormatTimeObject;
        const orderDate = formatWithLocale(new Date(order.dt_start), 'dd MMMM yyyy');
        const orderTime = formattedTime.time;

        // Initialize date map if it doesn't exist
        if (!newOrdersMap.has(orderDate)) {
            newOrdersMap.set(orderDate, new Map());
        }

        const timeMap = newOrdersMap.get(orderDate)!;

        // Initialize time map if it doesn't exist
        if (!timeMap.has(orderTime)) {
            timeMap.set(orderTime, []);
        }

        // Add the order to the appropriate time list
        timeMap.get(orderTime)!.push(order);
    });

    // Create a new array for the updated order groups
    const newOrdersGroups: OrderGroup[] = [];

    if (lastOrderTable) {
        console.log({lastOrderTable})
        // Convert the existing orders object into a map for easy updates
        const existingOrdersMap = new Map<string, Map<string, Order[]>>();

        Object.entries(lastOrderTable.orders).forEach(([time, ordersList]) => {
            const date = lastOrderTable.date;
            if (!existingOrdersMap.has(date)) {
                existingOrdersMap.set(date, new Map());
            }
            const orders = ordersList as unknown as Order[];
            const timeMap = existingOrdersMap.get(date);
            if (timeMap) {
                console.log({time})
                timeMap.set(time, orders);
            }
        });

        // Merge existing orders with new orders
        console.log({existingOrdersMap})
        existingOrdersMap.forEach((timeMap, date) => {
            
            // Object.entries(timeMap).forEach(([key, value]) => {
            //     console.log(`${key}: ${value}`);
            // });
           // console.log(existingOrdersMap.get(date)?.get('2'));
            const updatedOrdersList = Array.from(timeMap.entries()).map(([time, ordersList]) => 
                {

                    Object.entries(ordersList).forEach(([key, value]) => {
                        console.log(`${key}: ${value}`);
                    });
                    const clonedOrderList = JSON.parse(JSON.stringify(ordersList));
                     console.log(clonedOrderList);

                    //console.log(newOrdersMap.get(date))
                    return {
                        time,
                        ordersList:[
                        //ordersList.concat(newOrdersMap.get(date)?.get(time) || [])
                            ...ordersList,
                            // ...(newOrdersMap.get(date)?.get(time) || [])
                            
                            ...(newOrdersMap.get(date)?.get(time) || [])
                        ]

                        
                    }
                }
            );

            newOrdersGroups.push({
                date,
                orders: updatedOrdersList
            });
        });
    }

    // Add new orders groups that were not present in the lastOrderTable
    newOrdersMap.forEach((timeMap, date) => {
        if (!newOrdersGroups.some(group => group.date === date)) {
            newOrdersGroups.push({
                date,
                orders: Array.from(timeMap.entries()).map(([time, ordersList]) => ({
                    time,
                    ordersList
                }))
            });
        }
    });

    // Replace the old ordersGroups with the new updated one
    state.ordersGroups = newOrdersGroups;
};
