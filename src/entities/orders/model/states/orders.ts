import { OrdersState } from "../types";

export const ordersStates: Partial<OrdersState> = {
	orders: [],
	waitingOrders: [],
	ordersGroups: [],
	ordersByTable: [],
	orderDetail: null,
	orderVisit: null,
	ordersDelayed: [],
	ordersByVisit: [],
	ordersByPerson: [],
	quantityOrdersByStatus: 0,
	quantityDelayedOrders: 0,
	selectedOrderId: 0,
	stats: {
		appointments: null,
		participants: null,
	}
}