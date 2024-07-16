import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getOrdersByDateTime, getOrdersByStatus, getOrdersDelayed } from "./ordersThunk";
import { Order, OrdersResponce, OrdersState } from "./types";

const initialState: OrdersState = {
    orders: [],
    quantityOrdersByStatus: 0,
    quantityDelayedOrders: 0,
    loading: true,
    error: null,
};

export const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getOrdersByDateTime.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByDateTime.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.orders = action.payload.results;
                state.quantityOrdersByStatus = state.orders.length;
            })
            .addCase(getOrdersByDateTime.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrdersByStatus.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByStatus.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.orders = action.payload.results;
            })
            .addCase(getOrdersByStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrdersDelayed.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersDelayed.fulfilled, (state, action: PayloadAction<Order[]>) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(getOrdersDelayed.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },
});

export const ordersReducer = ordersSlice.reducer;
export const { } = ordersSlice.actions;