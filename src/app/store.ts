import { configureStore } from "@reduxjs/toolkit";
import authSlice from "entities/user/auth/model/authSlice";

const arrayMiddlewares: any[] = [
];

export const makeStore = () => configureStore({
    reducer: {
        authSlice
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }).concat(arrayMiddlewares),
});


export const store = makeStore();