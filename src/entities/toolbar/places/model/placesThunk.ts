import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api/thunkQuery";
import { PlacesResponce } from "./types";

export const getPlaces = createAsyncThunk<PlacesResponce>(
    'getPlaces',
    async (_, { rejectWithValue }) => {
       return await thunkAxiosGet({ path: `/api/v1/places`, params: {is_active: true}, rejectWithValue });
    }
);