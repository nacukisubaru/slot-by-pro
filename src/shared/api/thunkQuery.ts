import axios from "axios";
import $api from "./axios.middlewares";
import { HTTP_HOST } from "shared/consts/https";

interface Params {
    [key: string]: string | number | boolean | Array<string | number | boolean>;
}

interface ThunkAxiosParams<T extends Params = any> {
    path: string, 
    params?: T, 
    isApi?: boolean,
    headers?: { [key: string]: string },
    method?: 'get' | 'post' | 'put' | 'patch'
    rejectWithValue: (value: any) => void;
}

export const queryBuilder = (path: string, params: Params): string => {
    let url: string = HTTP_HOST + path;
    if (params) {
        url += '?';
    }

    for (const inc in params) {
        if (Array.isArray(params[inc])) {
            (params[inc] as Array<string | number | boolean>).forEach((item) => {
                url += `${inc}[]=${item}&`;
            });
        } else {
            url += `${inc}=${params[inc]}&`;
        }
    }

    return url.slice(0, -1);
}

export const thunkAxiosRequest = async ({
    path = "",
    params = {},
    isApi = true,
    rejectWithValue,
    headers = {},
    method = 'get',
}: ThunkAxiosParams) => {
    if (method) {
        const url = method === 'get' ? queryBuilder(path, params) : HTTP_HOST + path;

        const axiosMethod = axios[method];
        const apiMethod = $api[method];

        const request = isApi ? apiMethod : axiosMethod;

        try {
            const response = await request(
                url, 
                method === 'get' ? { headers } : params, 
                method === 'get' ? undefined : { headers }
            );
            
            if (!response || !response.data) {
                throw new Error('error');
            }

            return response.data;

        } catch (error: any) {
            return rejectWithValue(error);
        }
    }
};