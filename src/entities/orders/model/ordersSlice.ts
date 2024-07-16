import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getOrdersByDateTime, getOrdersByVisit, getOrdersDelayed } from "./ordersThunk";
import { Order, OrdersResponce, OrdersState } from "./types";

const initialState: OrdersState = {
    orders: [],
    ordersDelayed: [],
    ordersByVisit: [],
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

            .addCase(getOrdersByVisit.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByVisit.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.ordersByVisit = action.payload.results;
                state.orders = action.payload.results;
            })
            .addCase(getOrdersByVisit.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrdersDelayed.pending, (state) => {
                state.loading = true;
                state.ordersDelayed = [];
            })
            .addCase(getOrdersDelayed.fulfilled, (state, action: PayloadAction<Order[]>) => {
                state.loading = false;
                state.ordersDelayed = action.payload;
                state.quantityDelayedOrders = state.ordersDelayed.length;
            })
            .addCase(getOrdersDelayed.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },
});

export const ordersReducer = ordersSlice.reducer;
export const { } = ordersSlice.actions;