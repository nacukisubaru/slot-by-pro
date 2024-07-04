import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api/thunkQuery";
import { OrdersByDateTimeParams, OrdersByStatusParams, OrdersResponce,  } from "./types";

export const getOrdersByDateTime = createAsyncThunk<OrdersResponce, OrdersByDateTimeParams>(
    '/api/v1/orders',
    async (params, { rejectWithValue }) => {
        const responce = {results: ordersByDate[params.dt_start__lte]};
        return responce;
        return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersByStatus = createAsyncThunk<OrdersResponce, OrdersByStatusParams>(
    '/api/v1/orders',
    async (params, { rejectWithValue }) => {
        const responce = {results: orders};
        return responce;
        return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);