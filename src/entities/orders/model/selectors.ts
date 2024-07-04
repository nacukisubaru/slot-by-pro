import { createSelector } from '@reduxjs/toolkit'
import { OrdersState } from './types';


const selectBase = createSelector(
    (state: RootState) => state,
    (state: RootState) => state.ordersReducer
);

export const selectOrders = createSelector(
    selectBase,
    (state: OrdersState) => state.orders
);