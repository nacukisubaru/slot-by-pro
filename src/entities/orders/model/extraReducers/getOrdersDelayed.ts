import { ActionReducerMapBuilder, PayloadAction } from '@reduxjs/toolkit';
import { getOrdersDelayed } from '../ordersThunk';
import { Order, OrdersState } from '../types';
import { CustomError } from 'shared/api';

export const getOrdersDelayedReducer = (builder: ActionReducerMapBuilder<OrdersState>) => {
	builder
		.addCase(getOrdersDelayed.pending, state => {
			state.loadingOrderDelayed = true;
			state.ordersDelayed = [];
			state.loadedTable = null;
			state.ordersByTable = [];
		})
		.addCase(
			getOrdersDelayed.fulfilled,
			(state, action: PayloadAction<Order[]>) => {
				state.loadingOrderDelayed = false;
				state.ordersDelayed = action.payload;
				state.quantityDelayedOrders = state.ordersDelayed.length;
				state.error = null;
			},
		)
		.addCase(
			getOrdersDelayed.rejected,
			(state, action: PayloadAction<CustomError | undefined>) => {
				state.loadingOrderDelayed = false;
				if (action.payload) {
					state.error = action.payload;
				}
			},
		)
}