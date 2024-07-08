import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet, thunkAxiosPost } from "shared/api/thunkQuery";
import { OrdersByDateTimeParams, OrdersByStatusParams, OrdersResponce,  } from "./types";
import { orders, ordersByDate, ordersDelayed } from "./mock";

export const getOrdersByDateTime = createAsyncThunk<OrdersResponce, OrdersByDateTimeParams>(
    'getOrdersByDateTime',
    async (params, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            const response = { results: ordersByDate[params.dt_start__lte] };
            return response;
        }
    
        return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersByStatus = createAsyncThunk<OrdersResponce, OrdersByStatusParams>(
    'getOrdersByStatus',
    async (params, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            const response = { results: orders };
            return response; 
        }

       return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersDelayed = createAsyncThunk<OrdersResponce>(
    'getOrdersDelayed',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            const response = { results: ordersDelayed };
            return response;
        }

       return await thunkAxiosGet({ path: `/api/v1/orders/delayed`, rejectWithValue });
    }
);

export const toStartVisitForOrder = createAsyncThunk<OrdersResponce, {id: number}>(
    'toStartVisitForOrder',
    async (params, { rejectWithValue }) => {
       return await thunkAxiosPost({ path: `/api/v1/orders/${params.id}/status/start_visit`, rejectWithValue });
    }
);