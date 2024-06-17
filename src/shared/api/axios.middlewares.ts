import axios from 'axios';
import { HTTP_HOST } from 'shared/consts/https';

const $api = axios.create({
    withCredentials: true,
    baseURL: HTTP_HOST
});

$api.interceptors.request.use((config: any) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('access')}`;
    return config;
});

$api.interceptors.response.use((config: any) => {
    return config;
},
    async (error:any) => {
        const originalRequest = error.config;
        if(error.response.status === 401 && error.config && !error.config._isRetry) {
            originalRequest._isRetry = true;
            try {
                const response = await axios.post(`${HTTP_HOST}/api/token/refresh/`, {refresh: localStorage.getItem('refresh')});
                //const response = await axios.get(`${HTTP_HOST}/users/refresh`, {withCredentials: true});
                if(response) {
                    localStorage.setItem("access", response.data.access);
                    return $api.request(originalRequest);
                }
            } catch (e) {
                localStorage.clear();
                return Promise.reject(error.response.data);
            }
        }
        return Promise.reject(error.response.data);
    }
 );

export default $api;
