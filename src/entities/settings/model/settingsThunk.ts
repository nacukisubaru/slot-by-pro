import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosRequest } from "shared/api";

export const getSettings = createAsyncThunk<>(
	'getSettings',
	async (params, { rejectWithValue }) => {
		return await thunkAxiosRequest({
			path: `/api/v1/settings`,
			params,
			rejectWithValue,
		});
	}
);