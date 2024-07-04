import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getOrdersByDateTime, getOrdersByStatus } from "./ordersThunk";
import { OrdersResponce, OrdersState } from "./types";

const initialState: OrdersState = {
    orders: [],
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
            })
            .addCase(getOrdersByDateTime.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.orders = action.payload.results;
            })
            .addCase(getOrdersByDateTime.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrdersByStatus.pending, (state) => {
                state.loading = true;
            })
            .addCase(getOrdersByStatus.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.orders = action.payload.results;
            })
            .addCase(getOrdersByStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const ordersReducer = ordersSlice.reducer;
export const {} = ordersSlice.actions;