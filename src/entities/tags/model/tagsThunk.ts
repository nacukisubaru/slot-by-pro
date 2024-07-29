import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api";
import { Tag, TagParams } from "./types";

export const getTagsList = createAsyncThunk<Tag[], TagParams>(
    'getTagsList',
    async (params, { rejectWithValue }) => {
       return await thunkAxiosGet({ path: `/api/v1/tags`, params, rejectWithValue });
    }
);