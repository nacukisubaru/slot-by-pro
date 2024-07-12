import { createApi } from '@reduxjs/toolkit/query/react';
import { Order } from './types';
import { HTTP_HOST } from 'shared/consts/https';
import { baseQuery } from 'shared/api';

export const ordersApi = createApi({
    reducerPath: 'api',
    baseQuery,
    endpoints: (builder) => ({
        getOrder: builder.query<Order, number>({
            query: (orderId) => `${HTTP_HOST}/api/v1/orders/${orderId}`,
        }),
    }),
});

export const { useGetOrderQuery } = ordersApi;