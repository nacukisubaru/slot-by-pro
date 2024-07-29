import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api";
import { Tag, TagParams } from "./types";

export const getTagsForPerson = createAsyncThunk<Tag[]>(
    'getTagsForPerson',
    async (_, { rejectWithValue }) => {
        const params: TagParams = {is_for_persons: true};
        return await thunkAxiosGet({ path: `/api/v1/tags`, params, rejectWithValue });
    }
);

export const getTagsForOrder = createAsyncThunk<Tag[]>(
    'getTagsForOrder',
    async (_, { rejectWithValue }) => {
        const params: TagParams = {is_for_orders: true};
        return await thunkAxiosGet({ path: `/api/v1/tags`, params, rejectWithValue });
    }
);