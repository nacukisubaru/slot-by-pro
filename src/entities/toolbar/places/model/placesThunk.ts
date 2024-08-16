import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosRequest } from "shared/api";
import { Place } from "./types";
import { mockPlacesResponse } from "./mock";

export const getPlaces = createAsyncThunk<Place[]>(
    'getPlaces',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockPlacesResponse;
        }
        return await thunkAxiosRequest({ path: `/api/v1/places`, params: { is_active: true }, rejectWithValue });
    }
);