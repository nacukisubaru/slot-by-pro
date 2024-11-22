import { ActionReducerMapBuilder, PayloadAction } from '@reduxjs/toolkit';
import { getOrdersByVisit } from '../ordersThunk';
import { OrdersResponce, OrdersState } from '../types';

export const getOrdersByVisitReducer = (builder: ActionReducerMapBuilder<OrdersState>) => {
	builder
		.addCase(getOrdersByVisit.pending, state => {
			state.loading = true;
			state.orders = [];
			state.loadedTable = null;
			state.ordersByTable = [];
		})
		.addCase(
			getOrdersByVisit.fulfilled,
			(state, action: PayloadAction<OrdersResponce>) => {
				state.loading = false;
				state.ordersByVisit = action.payload.results;
				state.stats = action.payload.stats;
				state.error = null;
			},
		)
		.addCase(getOrdersByVisit.rejected, (state, action) => {
			state.loading = false;
			state.stats = {
				appointments: 'error',
				participants: 'error',
			};
			if (action.payload) {
				state.error = action.payload;
			}
		})
};