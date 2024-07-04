import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api/thunkQuery";
import { OrdersByDateTimeParams, OrdersByStatusParams, OrdersResponce,  } from "./types";
import { ordersByDate } from "./mock";

export const getOrdersByDateTime = createAsyncThunk<OrdersResponce, OrdersByDateTimeParams>(
    '/api/v1/orders',
    async (params, { rejectWithValue }) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const response = { results: ordersByDate[params.dt_start__lte] };
        console.log({response})
        if (!response.results) {
            throw new Error('No data available for the provided date');
        }
        return response;  
        //return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);

export const getOrdersByStatus = createAsyncThunk<OrdersResponce, OrdersByStatusParams>(
    '/api/v1/orders2',
    async (params, { rejectWithValue }) => {
        const responce = {results: orders};
        return responce;
        return await thunkAxiosGet({ path: `/api/v1/orders`, params, rejectWithValue });
    }
);