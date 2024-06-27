import axios from "axios";
import $api from "./axios.middlewares";
import { HTTP_HOST } from "shared/consts/https";

interface ThunkAxiosParams {
    path: string, 
    params?: Object, 
    isApi?: boolean, 
    rejectWithValue: any
}

export interface IQueryBuilder {
    action: string,
    params: any
}

export const queryBuilder = (path: string, params: any) => {
    let url: string = HTTP_HOST + path;
    if (params) {
        url += '?';
    }
    //warning нужно исправить
    for (let inc in params) {
        if (Array.isArray(params[inc])) {
            params[inc].map((item: string) => {
                url += inc + '[]=' + item + "&";
                return url;
            });
        } else {
            url += inc + '=' + params[inc] + "&";
        }
    }

    return url.slice(0, -1);
}


export const thunkAxiosPost = async ({
    path = "", 
    params = {}, 
    isApi = true, 
    rejectWithValue
}: ThunkAxiosParams) => {
    const url = HTTP_HOST + path;
    let request = axios;
    if (isApi) {
        request = $api;
    }

    try {
        const response = await request.post(url, params);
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
    let request = axios;
    if (isApi) {
        request = $api;
    }

    try {
        const response = await request.get(url);
        if (!response || !response.data) {
            throw new Error('error');
        }

        return response.data;

    } catch (error: any) {
        return rejectWithValue(error.response.data);
    }
}