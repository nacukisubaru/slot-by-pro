import { createAsyncThunk } from '@reduxjs/toolkit';
import { thunkAxiosRequest } from 'shared/api';
import {
	Person,
	PersonParams,
	PersonResponse,
	UpdatePersonParams,
} from './types';
import { data } from './data';

export const getPersons = createAsyncThunk<PersonResponse, PersonParams>(
	'getPersons',
	async (params, { rejectWithValue }) => {
		if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
			let page: number = 1;
			if (params.page) {
				page = params.page;
			}
			const data2: any = data;
			return data2[page];
		}

		const search = params.search;
		if (search && search.includes('+7') && search.length <= 5) {
			return;
		}

		return await thunkAxiosRequest({
			path: `/api/v1/persons`,
			params,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const getPersonsBookList = createAsyncThunk<
	PersonResponse,
	PersonParams
>(
	'getPersonsBookList',
	async (params, { rejectWithValue }) => {
		if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
			let page: number = 1;
			if (params.page) {
				page = params.page;
			}
			const data2: any = data;
			return data2[page];
		}

		return await thunkAxiosRequest({
			path: `/api/v1/persons`,
			params,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const getPerson = createAsyncThunk<
	Person,
	{ id: number; isDefaultPerson?: boolean }
>(
	'getPerson',
	async (params, { rejectWithValue }) => {
		return await thunkAxiosRequest({
			path: `/api/v1/persons/${params.id}`,
			rejectWithValue,
		});
	},
	{
		getPendingMeta: params => params,
	},
);

export const updatePerson = createAsyncThunk<Person, UpdatePersonParams>(
	'updatePerson',
	async (params, { rejectWithValue }) => {
		return await thunkAxiosRequest({
			path: `/api/v1/persons/${params.id}`,
			params: params.body,
			method: 'patch',
			rejectWithValue,
		});
	},
);
