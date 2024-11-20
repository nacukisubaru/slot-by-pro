import { createAsyncThunk } from '@reduxjs/toolkit';
import { CustomError, thunkAxiosRequest } from 'shared/api';
import {
	Filter,
	Order,
	OrderBookingData,
	OrdersByDateTimeParams,
	OrdersResponce,
	PostOrderResponce,
} from './types';
import { orders, ordersByDate, ordersDelayed } from './mock';

export const getOrdersByDateTime = createAsyncThunk<
	OrdersResponce,
	OrdersByDateTimeParams
>('getOrdersByDateTime', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES && params.dt_start) {
		const response = { results: ordersByDate[params.dt_start] };
		return response;
	}

	return await thunkAxiosRequest({
		path: `/api/v1/orders`,
		params,
		rejectWithValue,
	});
});

export const getOrdersByFilter = createAsyncThunk<OrdersResponce, Filter>(
	'getOrdersByFilter',
	async (params, { rejectWithValue }) => {
		if (
			import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES &&
			params.dt_start__gte
		) {
			const response = { results: ordersByDate[params.dt_start__gte] };
			return response;
		}

		return await thunkAxiosRequest({
			path: `/api/v1/orders`,
			abortWithParams: true,
			params,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const getOrdersByVisit = createAsyncThunk<
	OrdersResponce,
	unknown,
	{ rejectValue: CustomError }
>('getOrdersByVisit', async (_, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		const response = { results: orders };
		return response;
	}
	const params = { status: 'visit_started' };
	return await thunkAxiosRequest({
		path: `/api/v1/orders`,
		params,
		rejectWithValue,
	});
});

export const getOrdersByTable = createAsyncThunk<OrdersResponce, Filter>(
	'getOrdersByTable',
	async (params, { rejectWithValue }) => {
		if (
			import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES &&
			params.dt_start__gte
		) {
			const response = { results: orders };
			return response;
		}

		return await thunkAxiosRequest({
			path: `/api/v1/orders`,
			params,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const getOrdersDelayed = createAsyncThunk<
	Order[],
	unknown,
	{ rejectValue: CustomError }
>('getOrdersDelayed', async (_, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return ordersDelayed;
	}
	return await thunkAxiosRequest({
		path: `/api/v1/orders/delayed`,
		rejectWithValue,
	});
});

export const getOrder = createAsyncThunk<
	Order,
	{ id: number },
	{ rejectValue: CustomError }
>(
	'getOrder',
	async (params, { rejectWithValue }) => {
		if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
			return ordersDelayed[0];
		}
		return await thunkAxiosRequest({
			path: `/api/v1/orders/${params.id}`,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const getOrderVisit = createAsyncThunk<
	Order,
	{ id: number },
	{ rejectValue: CustomError }
>('getOrderVisit', async (params, { rejectWithValue }) => {
	return await thunkAxiosRequest({
		path: `/api/v1/orders/${params.id}`,
		rejectWithValue,
	});
});

export const toStartVisitForOrder = createAsyncThunk<
	unknown,
	{ id: number },
	{ rejectValue: CustomError }
>('toStartVisitForOrder', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}
	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders/${params.id}/status/start_visit`,
		rejectWithValue,
	});
});

export const toEndVisitOrder = createAsyncThunk<
	unknown,
	{ id: number },
	{ rejectValue: CustomError }
>('toEndVisitOrder', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}
	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders/${params.id}/status/end_visit`,
		rejectWithValue,
	});
});

export const toCancelBooking = createAsyncThunk<
	unknown,
	{ id: number },
	{ rejectValue: CustomError }
>('toCancelBooking', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}
	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders/${params.id}/status/cancel`,
		params: { status: 'cancelled' },
		rejectWithValue,
	});
});

export const toWaitingList = createAsyncThunk<
	unknown,
	{ id: number },
	{ rejectValue: CustomError }
>('toWaitingList', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}
	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders/${params.id}/status/to_waiting_list`,
		rejectWithValue,
	});
});

export const createOrder = createAsyncThunk<
	Order,
	OrderBookingData,
	{ rejectValue: CustomError }
>('createOrder', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}

	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders`,
		params: { ...params },
		rejectWithValue,
	});
});

export const editOrder = createAsyncThunk<
	PostOrderResponce,
	OrderBookingData,
	{ rejectValue: CustomError }
>('editOrder', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}

	return await thunkAxiosRequest({
		method: 'patch',
		path: `/api/v1/orders/${params.id}`,
		params: { ...params },
		rejectWithValue,
	});
});

export const editOrderConfirmed = createAsyncThunk<
	PostOrderResponce,
	{ is_confirmed: boolean | null; id?: number; },
	{ rejectValue: CustomError }
>('editOrder', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}

	return await thunkAxiosRequest({
		method: 'patch',
		path: `/api/v1/orders/${params.id}`,
		params: { is_confirmed: params.is_confirmed },
		rejectWithValue,
	});
});

export const toBook = createAsyncThunk<
	PostOrderResponce,
	OrderBookingData,
	{ rejectValue: CustomError }
>('toBook', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}
	const cryptoKey = params.idempotencyKey || crypto.randomUUID();
	delete params.idempotencyKey;
	return await thunkAxiosRequest({
		method: 'post',
		path: `/api/v1/orders/book`,
		params: { ...params },
		rejectWithValue,
		headers: { 'X-Idempotency-Key': cryptoKey },
	});
});

export const editBooking = createAsyncThunk<
	PostOrderResponce,
	OrderBookingData,
	{ rejectValue: CustomError }
>('editBooking', async (params, { rejectWithValue }) => {
	if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
		return true;
	}

	const cryptoKey = params.idempotencyKey || crypto.randomUUID();
	delete params.idempotencyKey;

	return await thunkAxiosRequest({
		path: `/api/v1/orders/book`,
		params: { ...params },
		method: 'put',
		rejectWithValue,
		headers: { 'X-Idempotency-Key': cryptoKey },
	});
});

export const getWaitingOrders = createAsyncThunk<OrdersResponce, Filter>(
	'waitingOrders',
	async (params, { rejectWithValue }) => {
		if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
			return true;
		}

		const filterParams: Filter = {
			...params,
			status: ['waiting_list'],
			ordering: 'dt_start',
		};

		return await thunkAxiosRequest({
			path: `/api/v1/orders`,
			params: filterParams,
			abortWithParams: true,
			rejectWithValue,
		});
	},
);

export const getOrdersByPerson = createAsyncThunk<
	OrdersResponce,
	{ person: number; ordering: string },
	{ rejectValue: CustomError }
>(
	'getOrdersByPerson',
	async (params, { rejectWithValue }) => {
		return await thunkAxiosRequest({
			path: `/api/v1/orders`,
			params,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const restoreOrderToVisit = createAsyncThunk<
	OrdersResponce,
	{ id: number },
	{ rejectValue: CustomError }
>('restoreOrderToVisit', async (params, { rejectWithValue }) => {
	return await thunkAxiosRequest({
		path: `/api/v1/orders/${params.id}/status/restore_to_visit`,
		method: 'post',
		rejectWithValue,
	});
});

export const restoreOrderToAppointment = createAsyncThunk<
	OrdersResponce,
	{ id: number },
	{ rejectValue: CustomError }
>('restoreOrderToAppoinment', async (params, { rejectWithValue }) => {
	return await thunkAxiosRequest({
		path: `/api/v1/orders/${params.id}/status/restore_to_appointment`,
		method: 'post',
		rejectWithValue,
	});
});

export const markOrderVisitAsMissed = createAsyncThunk<
	OrdersResponce,
	{ id: number },
	{ rejectValue: CustomError }
>('markOrderVisitAsMissed', async (params, { rejectWithValue }) => {
	return await thunkAxiosRequest({
		path: `/api/v1/orders/${params.id}/status/mark_visit_as_missed`,
		method: 'post',
		rejectWithValue,
	});
});
