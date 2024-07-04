import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api/thunkQuery";
import { OrdersByDateTimeParams, OrdersByStatusParams, OrdersResponce,  } from "./types";
import { orders, ordersByDate, ordersDelayed } from "./mock";

export const getOrdersByDateTime = createAsyncThunk<OrdersResponce, OrdersByDateTimeParams>(
    'getOrdersByDateTime',
    async (params, { rejectWithValue }) => {
        await new Promise(resolve => setTimeout(resolve, 10));
        const response = { results: ordersByDate[params.dt_start__lte] };

        if (!response.results) {
            throw new Error('No data available for the provided date');
        }
        return response;  
        //return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersByStatus = createAsyncThunk<OrdersResponce, OrdersByStatusParams>(
    'getOrdersByStatus',
    async (params, { rejectWithValue }) => {
        await new Promise(resolve => setTimeout(resolve, 10));
        const response = { results: orders };

        if (!response.results) {
            throw new Error('No data available for the provided date');
        }
        return response;  

       // return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersDelayed = createAsyncThunk<OrdersResponce>(
    'getOrdersDelayed',
    async (_, { rejectWithValue }) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const response = { results: ordersDelayed };

        if (!response.results) {
            throw new Error('No data available for the provided date');
        }
        return response;  

       // return await thunkAxiosGet({ path: `/api/v1/orders/delayed`, params, rejectWithValue });
    }
);