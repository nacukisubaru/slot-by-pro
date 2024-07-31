import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api";
import { PersonParams, PersonResponse } from "./types";
import { data } from "./data";

export const getPersons = createAsyncThunk<PersonResponse, PersonParams>(
    'getPersons',
    async (params, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return data;
        }
        return await thunkAxiosGet({ path: `/api/v1/persons`, params, rejectWithValue });
    },
    {
        getPendingMeta: (params) => params
    }
);