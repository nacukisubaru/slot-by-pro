import { createAsyncThunk } from "@reduxjs/toolkit";
import { thunkAxiosGet } from "shared/api";
import { PersonParams, PersonResponse } from "./types";

export const getPersons = createAsyncThunk<PersonResponse, PersonParams>(
    'getPersons',
    async (params, { rejectWithValue }) => {
        const response = await thunkAxiosGet({ path: `/api/v1/persons`, params, rejectWithValue });
        return response;
    }
);