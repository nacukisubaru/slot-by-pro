import axios from "axios";
import $api from "./axios.middlewares";
import { HTTP_HOST } from "shared/consts/https";


interface Params {
    [key: string]: string | number | boolean | Array<string | number | boolean>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface ThunkAxiosParams<T extends Params = any> {
    path: string, 
    params?: T, 
    isApi?: boolean,
    headers?: { [key: string]: string },
    method?: 'get' | 'post' | 'put' | 'patch'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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


export const thunkAxiosPost = async ({
    path = "", 
    params = {}, 
    isApi = true, 
    rejectWithValue,
    headers = {}
}: ThunkAxiosParams) => {
    const url = HTTP_HOST + path;
    let request = axios.post;
    if (isApi) {
        request = $api.post;
    }

    try {
        const response = await request(url, params, {headers});
        if (!response || !response.data) {
            throw new Error('error');
        }

        return response.data;

    } catch (error: any) {
        return rejectWithValue(error);
    }
}

export const thunkAxiosGet = async ({
    path = "", 
    params = {}, 
    isApi = true, 
    rejectWithValue}: ThunkAxiosParams
) => {
    const url = queryBuilder(path, params);
    let request = axios.get;
    if (isApi) {
        request = $api.get;
    }

    try {
        const response = await request(url);
        if (!response || !response.data) {
            throw new Error('error');
        }

        return response.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        return rejectWithValue(error.response.data);
    }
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