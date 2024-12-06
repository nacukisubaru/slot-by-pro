import { createSelector } from '@reduxjs/toolkit';
import { OrdersState } from './types';

const selectBase = createSelector(
	(state: RootState) => state,
	(state: RootState) => state.ordersReducer,
);

export const selectOrders = createSelector(
	selectBase,
	(state: OrdersState) => state.orders,
);

export const selectOrdersDelayed = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersDelayed,
);

export const selectOrdersByTable = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersByTable,
);

export const selectLoadedTable = createSelector(
	selectBase,
	(state: OrdersState) => state.loadedTable,
);

export const selectOrdersError = createSelector(
	selectBase,
	(state: OrdersState) => state.error,
);

export const selectOrdersLoader = createSelector(
	selectBase,
	(state: OrdersState) => state.loading,
);

export const selectOrderLoader = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingDetail,
);

export const selectOrderBookingData = createSelector(
	selectBase,
	(state: OrdersState) => state.orderBookingData,
);

export const selectOrderDetail = createSelector(
	selectBase,
	(state: OrdersState) => state.orderDetail,
);

export const selectOrdersGroups = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersGroups,
);

export const selectOrdersByDate = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersByDate?.[0]?.orders,
);

export const selectOrdersGroupsLoader = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingOrderGroups,
);

export const selectOrderId = createSelector(
	selectBase,
	(state: OrdersState) => state.selectedOrderId,
);

export const selectStats = createSelector(
	selectBase,
	(state: OrdersState) => state.stats,
);

export const selectWaitingOrders = createSelector(
	selectBase,
	(state: OrdersState) => state.waitingOrders,
);

export const selectLoaderWaitingOrders = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingWaitingOrders,
);

export const selectOrderVisit = createSelector(
	selectBase,
	(state: OrdersState) => state.orderVisit,
);

export const selectOrderVisitLoader = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingOrderVisit,
);

export const selectOrdersByPerson = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersByPerson,
);

export const selectOrdersByPersonLoader = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingOrdersByPerson,
);

export const selectOrdersByPersonError = createSelector(
	selectBase,
	(state: OrdersState) => state.errorOrdersByPerson,
);

export const selectOrderForBooking = createSelector(
	selectBase,
	(state: OrdersState) => state.orderVisit || state.orderDetail,
);

export const selectBookingThreadMod = createSelector(
	selectBase,
	(state: OrdersState) => state.bookingThreadMod,
);

export const selectBookingApplicationMod = createSelector(
	selectBase,
	(state: OrdersState) => state.bookingApplicationMod,
);

export const selectLoadingError = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingError,
);

export const selectOrdersWaitingNext = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersWaitingNext?.[0]?.orders,
);

export const selectOrdersDelayedNext = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersDelayedNext,
);

export const selectLoadingNext = createSelector(
	selectBase,
	(state: OrdersState) => state.loadingNext,
);

export const selectOrdersSearchNext = createSelector(
	selectBase,
	(state: OrdersState) => state.ordersSearchNext,
);