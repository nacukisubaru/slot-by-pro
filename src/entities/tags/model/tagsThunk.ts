import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosRequest } from "shared/api";
import { mockTagsData } from "./mock";

export const getTagsForPerson = createAsyncThunk(
    'getTagsForPerson',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockTagsData.personTags;
        }
        const params = { is_for_persons: true };
        return await thunkAxiosRequest({ path: `/api/v1/tags`, params, rejectWithValue });
    }
);

export const getTagsForOrder = createAsyncThunk(
    'getTagsForOrder',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockTagsData.orderTags;
        }
        const params = { is_for_orders: true };
        return await thunkAxiosRequest({ path: `/api/v1/tags`, params, rejectWithValue });
    }
);