import { ActionReducerMapBuilder, PayloadAction } from '@reduxjs/toolkit';
import { getOrderVisit } from '../ordersThunk';
import { Order, OrdersState } from '../types';
import { CustomError } from 'shared/api';

export const getOrderVisitReducer = (builder: ActionReducerMapBuilder<OrdersState>) => {
	builder
		.addCase(getOrderVisit.pending, state => {
			state.loadingOrderVisit = true;
			state.orderVisit = null;
		})
		.addCase(
			getOrderVisit.fulfilled,
			(state, action: PayloadAction<Order>) => {
				state.loadingOrderVisit = false;
				state.orderVisit = action.payload;
				state.error = null;
			},
		)
		.addCase(
			getOrderVisit.rejected,
			(state, action: PayloadAction<CustomError | undefined>) => {
				state.loadingOrderVisit = false;
				if (action.payload) {
					state.error = action.payload;
				}
			},
		)
};

