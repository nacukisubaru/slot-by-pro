import { createApi } from '@reduxjs/toolkit/query/react';
import { Order } from './types';
import { HTTP_HOST } from 'shared/consts/https';
import { baseQuery } from 'shared/api';
import { ordersDelayed } from './mock';

const mockBaseQuery = async () => {
    return { data: ordersDelayed[1] };
};

const selectedBaseQuery = import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES ? mockBaseQuery : baseQuery;

export const ordersApi = createApi({
    reducerPath: 'api',
    baseQuery:  selectedBaseQuery,
    endpoints: (builder) => ({
        getOrder: builder.query<Order, number>({
            query: (orderId) => `${HTTP_HOST}/api/v1/orders/${orderId}`,
        }),
    }),
});

export const { useGetOrderQuery } = ordersApi;