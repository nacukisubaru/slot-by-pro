import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api/thunkQuery";
import { PlacesResponce } from "./types";
import { mockPlacesResponse } from "./mock";

export const getPlaces = createAsyncThunk<PlacesResponce>(
    'getPlaces',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockPlacesResponse;
        }
        return await thunkAxiosGet({ path: `/api/v1/places`, params: { is_active: true }, rejectWithValue });
    }
);